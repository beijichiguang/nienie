import React, { useState, useEffect } from 'react';
import { playClip, playPop, VOICE_PROFILES } from '../utils/sound';

export function ParentSettingsModal({
  open,
  babyName,
  voiceProfile,
  sfxEnabled,
  voiceEnabled,
  onSaveName,
  onChangeVoiceProfile,
  onToggleSfx,
  onToggleVoice,
  onResetStars,
  onClose
}) {
  const [draftName, setDraftName] = useState(babyName);

  useEffect(() => {
    setDraftName(babyName);
  }, [babyName, open]);

  if (!open) return null;

  const handleSave = (e) => {
    e.preventDefault();
    const trimmed = draftName.trim();
    onSaveName(trimmed || '小宝贝');
    playPop();
    onClose();
  };

  const handleSelectVoice = (profileId) => {
    playPop();
    onChangeVoiceProfile(profileId);
    // Immediately audition the selected voice so parent can compare naturally!
    playClip('welcome_default', profileId);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: '560px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title">⚙️ 家长设置</h2>
          <button className="close-btn" onClick={onClose} aria-label="关闭">
            ×
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 900 }}>宝宝小名</div>
              <div style={{ fontSize: '13px', color: '#4b617a' }}>
                会显示在首页欢迎语里
              </div>
            </div>
            <input
              type="text"
              className="setting-input"
              maxLength={10}
              placeholder="例如：小宝贝"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
            />
          </div>

          <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <div>
              <div style={{ fontWeight: 900 }}>🎙️ 配音声音选择（点选即可试听）</div>
              <div style={{ fontSize: '13px', color: '#4b617a' }}>
                自由切换小男孩、小女生、大人女声或大人男声，全部为自然真人感语音
              </div>
            </div>
            <div className="voice-grid">
              {VOICE_PROFILES.map((vp) => {
                const active = voiceProfile === vp.id;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    className={`voice-card voice-card-${vp.id} ${active ? 'active' : ''}`}
                    onClick={() => handleSelectVoice(vp.id)}
                  >
                    <span style={{ fontSize: '30px', lineHeight: 1 }}>{vp.icon}</span>
                    <strong style={{ fontSize: '16px', marginTop: '6px' }}>{vp.label}</strong>
                    <span style={{ fontSize: '12px', opacity: 0.85, marginTop: '2px' }}>
                      {vp.desc}
                    </span>
                    <span className="voice-pill-tag">
                      {active ? '✓ 使用中' : '🔊 试听'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 900 }}>轻柔音效</div>
              <div style={{ fontSize: '13px', color: '#4b617a' }}>
                点击星空流星和按钮的叮咚声
              </div>
            </div>
            <button
              type="button"
              className="speak-again-btn"
              onClick={onToggleSfx}
            >
              {sfxEnabled ? '🔊 已开启' : '🔇 已静音'}
            </button>
          </div>

          <div className="setting-row">
            <div>
              <div style={{ fontWeight: 900 }}>语音朗读</div>
              <div style={{ fontSize: '13px', color: '#4b617a' }}>
                数学中文提示与物品中英双语点读
              </div>
            </div>
            <button
              type="button"
              className="speak-again-btn"
              onClick={onToggleVoice}
            >
              {voiceEnabled ? '🗣️ 已开启' : '🔇 已关闭'}
            </button>
          </div>

          <div className="setting-row" style={{ borderBottom: 'none' }}>
            <div>
              <div style={{ fontWeight: 900 }}>小星星罐子</div>
              <div style={{ fontSize: '13px', color: '#4b617a' }}>
                重新开始收集小星星
              </div>
            </div>
            <button
              type="button"
              className="speak-again-btn"
              style={{
                background: 'linear-gradient(135deg, #ff7096, #ff477e)',
                boxShadow: '0 4px 0 #c92658'
              }}
              onClick={() => {
                onResetStars();
                playPop();
              }}
            >
              清空星星
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
            <button type="submit" className="primary-btn">
              保存设置
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
