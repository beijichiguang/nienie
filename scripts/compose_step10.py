import cv2
import numpy as np
import os

ROOT = os.path.join(os.path.dirname(__file__), "..")
IMG_DIR = os.path.join(ROOT, "public", "images", "fromzero", "skyscraper")
SCRATCH = r"C:\Users\maxy\.gemini\antigravity\brain\4200c71f-bbc3-4e96-b7b3-02b6ccab8552\scratch"

step9 = cv2.imread(os.path.join(IMG_DIR, "step-9.jpg"))
step1 = cv2.imread(os.path.join(IMG_DIR, "step-1.jpg"))
assert step9 is not None and step1 is not None
H, W = step9.shape[:2]  # 756 x 1344
canvas = step9.copy()
rng = np.random.default_rng(7)


def feather_paste(dst, src, mask_u8, blur_ksize=11):
    if blur_ksize > 1:
        if blur_ksize % 2 == 0:
            blur_ksize += 1
        alpha = cv2.GaussianBlur(mask_u8, (blur_ksize, blur_ksize), 0).astype(np.float32) / 255.0
    else:
        alpha = mask_u8.astype(np.float32) / 255.0
    alpha3 = alpha[..., None]
    out = dst.astype(np.float32) * (1.0 - alpha3) + src.astype(np.float32) * alpha3
    return np.clip(out, 0, 255).astype(np.uint8)


def warp_quad(src_img, src_pts, dst_pts, out_shape):
    M = cv2.getPerspectiveTransform(
        np.array(src_pts, dtype=np.float32),
        np.array(dst_pts, dtype=np.float32),
    )
    warped = cv2.warpPerspective(
        src_img,
        M,
        (out_shape[1], out_shape[0]),
        flags=cv2.INTER_LANCZOS4,
        borderMode=cv2.BORDER_REFLECT_101,
    )
    mask = np.zeros((out_shape[0], out_shape[1]), dtype=np.uint8)
    cv2.fillConvexPoly(mask, np.array(dst_pts, dtype=np.int32), 255)
    return warped, mask


# ==============================================================================
# 1. SEAMLESS SKY RECONSTRUCTION (NEVER SAMPLING PENTHOUSE GREY!)
# ==============================================================================
sky_crane_mask = np.zeros((H, W), dtype=np.uint8)
jib_poly = np.array([
    [546, 22], [900, 22], [982, 122], [982, 195], [892, 226],
    [813, 210], [813, 185], [667, 154], [546, 72]
], dtype=np.int32)
cv2.fillPoly(sky_crane_mask, [jib_poly], 255)

building_and_penthouse_poly = np.array([
    [522, 182], [667, 155], [812, 186], [812, 210],
    [886, 225], [886, 540], [667, 600], [454, 528], [454, 224], [522, 212]
], dtype=np.int32)
cv2.fillPoly(sky_crane_mask, [building_and_penthouse_poly], 0)

dilated_sky_mask = cv2.dilate(sky_crane_mask, np.ones((15, 15), np.uint8))
cv2.fillPoly(dilated_sky_mask, [building_and_penthouse_poly], 0)

sky_plate = canvas.copy().astype(np.float32)
for y in range(16, 228):
    row_m = dilated_sky_mask[y] > 0
    if not np.any(row_m):
        continue
    xs = np.where(row_m)[0]
    x_left = max(12, xs[0] - 14)
    x_right = min(W - 13, xs[-1] + 14)

    # IMPORTANT: If (x_left, y) falls on or near the grey penthouse (y >= 150 and x_left >= 520),
    # sample clean sky from x = 490 at the same y (pure open left sky), NEVER the penthouse!
    if y >= 150 and x_left >= 515:
        c_left = np.median(canvas[max(0, y - 2) : y + 3, 470:495], axis=(0, 1))
    else:
        c_left = np.median(canvas[max(0, y - 2) : y + 3, max(0, x_left - 10) : x_left], axis=(0, 1))

    c_right = np.median(canvas[max(0, y - 2) : y + 3, x_right : min(W, x_right + 10)], axis=(0, 1))
    span = max(1, x_right - x_left)
    t = ((np.arange(x_left, x_right + 1) - x_left) / span)[:, None]
    sky_plate[y, x_left : x_right + 1] = c_left * (1.0 - t) + c_right * t

sky_plate = np.clip(sky_plate + rng.normal(0, 1.1, sky_plate.shape).astype(np.float32), 0, 255).astype(np.uint8)
canvas = feather_paste(canvas, sky_plate, dilated_sky_mask, blur_ksize=23)


# ==============================================================================
# 2. RAZOR-SHARP PENTHOUSE & TOP-FLOOR (8F) GLASS COMPLETION
# ==============================================================================
src_pent = [[667, 155], [702, 163], [702, 186], [667, 179]]
dst_pent = [[667, 155], [810, 186], [810, 209], [667, 179]]
w_pent, m_pent = warp_quad(step9, src_pent, dst_pent, (H, W))
canvas = feather_paste(canvas, w_pent, m_pent, blur_ksize=3)

src_left_7f = [[596, 260], [667, 253], [667, 307], [596, 312]]
dst_left_8f = [[596, 207], [667, 198], [667, 253], [596, 260]]
w_l8, m_l8 = warp_quad(canvas, src_left_7f, dst_left_8f, (H, W))
canvas = feather_paste(canvas, w_l8, m_l8, blur_ksize=3)

src_parapet_r = [[768, 201], [834, 215], [834, 231], [768, 218]]
dst_parapet_r = [[667, 179], [774, 202], [774, 219], [667, 198]]
w_pr, m_pr = warp_quad(step9, src_parapet_r, dst_parapet_r, (H, W))
canvas = feather_paste(canvas, w_pr, m_pr, blur_ksize=3)

src_right_7f = [[667, 253], [780, 269], [780, 320], [667, 307]]
dst_right_8f = [[667, 198], [780, 219], [780, 269], [667, 253]]
w_r8, m_r8 = warp_quad(canvas, src_right_7f, dst_right_8f, (H, W))
canvas = feather_paste(canvas, w_r8, m_r8, blur_ksize=3)


# ==============================================================================
# 3. REMOVE VERTICAL CRANE MAST ON RIGHT GLASS FACADE (x=778..885)
# ==============================================================================
src_right_clean = [[669, 180], [778, 203], [778, 566], [669, 597]]
dst_right_crane_side = [[778, 203], [885, 225], [885, 536], [778, 566]]
w_rfacade, m_rfacade = warp_quad(canvas, src_right_clean, dst_right_crane_side, (H, W))
w_rfacade = np.clip(w_rfacade.astype(np.float32) * 0.96, 0, 255).astype(np.uint8)
canvas = feather_paste(canvas, w_rfacade, m_rfacade, blur_ksize=5)


# ==============================================================================
# 4. REPLACE ENTIRE CONSTRUCTION LOT RIGHT OUT TO THE TRUE OUTER FENCE BASE!
# ==============================================================================
building_keep_poly = np.array([
    [454, 150], [885, 150], [885, 536], [667, 599], [454, 527]
], dtype=np.int32)

# True outer bottom edge of the yellow-and-black fence verified against step9_grid.jpg
lot_ground_poly = np.array([
    [262, 540],   # far-left outer base of yellow fence
    [268, 492],   # far-left top of fence corner
    [453, 444],   # back-left behind building
    [886, 448],   # back-right behind building
    [1098, 492],  # far-right top of fence corner
    [1104, 542],  # far-right outer base of yellow fence
    [935, 625],   # mid-right outer base of yellow fence
    [718, 724],   # front-bottom right of yellow-black corner
    [668, 726],   # front-bottom rounded corner tip
    [624, 723],   # front-bottom left of yellow-black corner
    [420, 620],   # mid-left outer base of yellow fence
], dtype=np.int32)

lot_mask = np.zeros((H, W), dtype=np.uint8)
cv2.fillPoly(lot_mask, [lot_ground_poly], 255)
cv2.fillPoly(lot_mask, [building_keep_poly], 0)

# Color-matched Pixar grass from step-1.jpg
clean_grass = step1[480:680, 185:350].copy().astype(np.float32)
clean_grass[..., 0] *= 0.88
clean_grass[..., 1] *= 0.91
clean_grass[..., 2] *= 0.89
clean_grass = np.clip(clean_grass, 0, 255).astype(np.uint8)

topdown = np.zeros((900, 900, 3), dtype=np.uint8)
gh, gw = clean_grass.shape[:2]
for ty in range(0, 900, gh):
    for tx in range(0, 900, gw):
        patch = clean_grass.copy()
        if (tx // gw) % 2 == 1:
            patch = cv2.flip(patch, 1)
        if (ty // gh) % 2 == 1:
            patch = cv2.flip(patch, 0)
        y2 = min(900, ty + gh)
        x2 = min(900, tx + gw)
        topdown[ty:y2, tx:x2] = patch[: y2 - ty, : x2 - tx]

# Sample exact warm sunlit sidewalk concrete color from step-9's outer sidewalk
real_sidewalk_bgr = np.median(step9[726:742, 640:695], axis=(0, 1)).astype(np.float32)
paver_base = np.full((900, 900, 3), real_sidewalk_bgr, dtype=np.uint8)
noise = rng.normal(0, 3.8, (900, 900, 1)).astype(np.float32)
paver_tex = np.clip(paver_base.astype(np.float32) + noise, 0, 255).astype(np.uint8)
dark_joint = tuple(int(max(0, c - 17)) for c in real_sidewalk_bgr)
light_joint = tuple(int(min(255, c + 11)) for c in real_sidewalk_bgr)
for g in range(0, 900, 50):
    cv2.line(paver_tex, (g, 0), (g, 900), dark_joint, 2)
    cv2.line(paver_tex, (0, g), (900, g), dark_joint, 2)
    cv2.line(paver_tex, (g + 2, 0), (g + 2, 900), light_joint, 1)

plaza_mask_td = np.zeros((900, 900), dtype=np.uint8)
cv2.rectangle(plaza_mask_td, (185, 185), (715, 715), 255, -1)
cv2.rectangle(plaza_mask_td, (380, 715), (540, 900), 255, -1)
cv2.rectangle(plaza_mask_td, (715, 420), (900, 560), 255, -1)
# Wide outer sidewalk border (0..54) so it seamlessly joins the existing public sidewalk!
cv2.rectangle(plaza_mask_td, (0, 0), (900, 54), 255, -1)
cv2.rectangle(plaza_mask_td, (0, 846), (900, 900), 255, -1)
cv2.rectangle(plaza_mask_td, (0, 0), (54, 900), 255, -1)
cv2.rectangle(plaza_mask_td, (846, 0), (900, 900), 255, -1)

trim_mask = cv2.dilate(plaza_mask_td, np.ones((7, 7), np.uint8)) - plaza_mask_td
topdown = feather_paste(topdown, paver_tex, plaza_mask_td, blur_ksize=3)
topdown[trim_mask > 0] = tuple(int(min(255, c + 14)) for c in real_sidewalk_bgr)

td_pts = [[0, 0], [900, 0], [900, 900], [0, 900]]
iso_pts = [[668, 378], [1118, 536], [668, 730], [250, 536]]
warped_ground, _ = warp_quad(topdown, td_pts, iso_pts, (H, W))

# Building shade + crisp AO contact shadow
shadow_layer = warped_ground.astype(np.float32)
bldg_shadow_mask = np.zeros((H, W), dtype=np.uint8)
cv2.fillPoly(bldg_shadow_mask, [np.array([
    [667, 598], [885, 536], [982, 560], [740, 636]
], dtype=np.int32)], 255)
bldg_shadow_f = cv2.GaussianBlur(bldg_shadow_mask, (29, 29), 0).astype(np.float32) / 255.0
shadow_layer *= (1.0 - 0.28 * bldg_shadow_f[..., None])

ao_mask = np.zeros((H, W), dtype=np.uint8)
cv2.line(ao_mask, (454, 527), (667, 599), 255, 7)
cv2.line(ao_mask, (667, 599), (885, 536), 255, 8)
ao_f = cv2.GaussianBlur(ao_mask, (11, 11), 0).astype(np.float32) / 255.0
shadow_layer *= (1.0 - 0.44 * ao_f[..., None])
warped_ground = np.clip(shadow_layer, 0, 255).astype(np.uint8)

outer_soft = cv2.GaussianBlur(lot_mask, (5, 5), 0)
cv2.fillPoly(outer_soft, [building_keep_poly], 0)
canvas = feather_paste(canvas, warped_ground, outer_soft, blur_ksize=1)

# Clean any stray tiny orange traffic cones/barrels on the outer sidewalk
cones_mask = np.zeros((H, W), dtype=np.uint8)
for (cx, cy, r) in [
    (463, 646, 13), (801, 689, 13), (885, 648, 12), (1056, 560, 12), (1088, 544, 11)
]:
    cv2.circle(cones_mask, (cx, cy), r, 255, -1)
cv2.fillPoly(cones_mask, [building_keep_poly], 0)
canvas = cv2.inpaint(canvas, cones_mask, 5, cv2.INPAINT_TELEA)


# ==============================================================================
# 5. EXTRACT REAL FULL UPRIGHT PIXAR PARK TREES & PLANT ALONG BACK & LAWN!
# ==============================================================================
# Verified exact tree coordinates from step9_grid.jpg:
# Tree A: x = 262..326, y = 602..702 (gorgeous round green street tree with trunk!)
# Tree B: x = 104..160, y = 514..592 (crisp medium round green tree with trunk!)
def extract_tree(x1, y1, x2, y2):
    crop = step9[y1:y2, x1:x2].copy()
    ch, cw = crop.shape[:2]
    hsv = cv2.cvtColor(crop, cv2.COLOR_BGR2HSV)
    # Green canopy mask (strictly green foliage, rejecting grey asphalt)
    canopy = cv2.inRange(hsv, (26, 48, 28), (90, 255, 255))
    # Keep only largest connected canopy component near top-center
    canopy = cv2.morphologyEx(canopy, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    canopy = cv2.morphologyEx(canopy, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    # Zero out bottom 14% of canopy mask so grass curb at tree base isn't grabbed, except narrow trunk!
    canopy[int(ch * 0.76) :, :] = 0
    trunk = np.zeros((ch, cw), dtype=np.uint8)
    tcx = cw // 2
    cv2.rectangle(trunk, (tcx - 2, int(ch * 0.64)), (tcx + 2, int(ch * 0.92)), 255, -1)
    # Paint trunk pixels warm natural bark brown (shaded on right) so no grey sidewalk bleeds onto trunk!
    trunk_only = cv2.bitwise_and(trunk, cv2.bitwise_not(canopy))
    crop[trunk_only > 0] = (52, 68, 88)
    mask = cv2.bitwise_or(canopy, trunk)
    return crop, mask


treeA_rgb, treeA_m = extract_tree(262, 602, 326, 700)
treeB_rgb, treeB_m = extract_tree(104, 514, 160, 592)


def plant_tree(img, src_rgb, src_m, center_x, base_y, scale=0.85, flip=False):
    sh_h, sh_w = src_rgb.shape[:2]
    nw, nh = int(sh_w * scale), int(sh_h * scale)
    t_rgb = cv2.resize(src_rgb, (nw, nh), interpolation=cv2.INTER_LANCZOS4)
    t_msk = cv2.resize(src_m, (nw, nh), interpolation=cv2.INTER_LINEAR)
    if flip:
        t_rgb = cv2.flip(t_rgb, 1)
        t_msk = cv2.flip(t_msk, 1)
    x1 = center_x - nw // 2
    y1 = base_y - nh
    if x1 < 0 or y1 < 0 or x1 + nw > W or y1 + nh > H:
        return img
    # Cast shadow on ground
    sh_mask = np.zeros((H, W), dtype=np.uint8)
    cv2.ellipse(
        sh_mask,
        (center_x + int(10 * scale), base_y - int(4 * scale)),
        (int(19 * scale), int(7 * scale)),
        12,
        0,
        360,
        255,
        -1,
    )
    sh_f = cv2.GaussianBlur(sh_mask, (13, 13), 0).astype(np.float32) / 255.0
    out = np.clip(img.astype(np.float32) * (1.0 - 0.35 * sh_f[..., None]), 0, 255).astype(np.uint8)
    roi = out[y1 : y1 + nh, x1 : x1 + nw]
    out[y1 : y1 + nh, x1 : x1 + nw] = feather_paste(roi, t_rgb, t_msk, blur_ksize=3)
    return out


# Plant natural perimeter trees along back-left, back-right, and front lawns (hiding back seam naturally!)
placements = [
    # Back-left park edge trees (smaller perspective scale)
    (treeB_rgb, treeB_m, 292, 514, 0.72, False),
    (treeB_rgb, treeB_m, 348, 496, 0.70, True),
    (treeB_rgb, treeB_m, 405, 478, 0.68, False),
    # Back-right park edge trees
    (treeB_rgb, treeB_m, 930, 480, 0.68, True),
    (treeB_rgb, treeB_m, 992, 498, 0.70, False),
    (treeB_rgb, treeB_m, 1058, 515, 0.72, True),
    # Foreground lawn accent trees (matching street tree scale)
    (treeA_rgb, treeA_m, 376, 566, 0.76, False),
    (treeA_rgb, treeA_m, 482, 616, 0.80, True),
    (treeA_rgb, treeA_m, 668, 690, 0.84, False),
    (treeA_rgb, treeA_m, 855, 618, 0.80, False),
    (treeA_rgb, treeA_m, 968, 568, 0.76, True),
]

# Ensure no tree overlaps the skyscraper facade itself except foreground ones naturally in front?
# Wait: none of these coordinates overlap the skyscraper (454..885, 150..598) except (482, 616) whose crown top goes up to 616-78 = 538 (slightly in front of left base, realistic 3D depth!) and (668, 690) -> top 608 (completely below building corner 599!).
for args in placements:
    canvas = plant_tree(canvas, *args)

out_scratch = os.path.join(SCRATCH, "step10_preview.jpg")
out_public = os.path.join(IMG_DIR, "step-10.jpg")
cv2.imwrite(out_scratch, canvas, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
cv2.imwrite(out_public, canvas, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
print("Pass 3 step-10.jpg saved!")
