// Screen · 第四期 报名页（绿暑期特辑）
// 反馈迭代：报名人数 → 结伴报名。每加一位同行的朋友，弹出独立报名框
// （称呼 + 联系方式），朋友也能选择自己的参与方式、登记想拍卖的东西。

const V04_MODES = [
  { id: 'item',  k: '带物来拍', short: '带物', d: '带一件旧物，讲故事 + 拍卖' },
  { id: 'story', k: '只讲故事', short: '讲故事', d: '不拍卖，只讲一段故事' },
  { id: 'watch', k: '只来围观', short: '围观', d: '坐下来，听别人的故事' },
];

function v04Input(t, extra) {
  return {
    width: '100%', height: 44, borderRadius: 12, border: `1px solid ${t.divider}`,
    background: t.card, padding: '0 14px', fontSize: 14, color: t.ink,
    fontFamily: '"Noto Sans SC", system-ui', outline: 'none', boxSizing: 'border-box', ...extra,
  };
}

function V04Field({ t, label, hint, children, optional, required }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 7 }}>
        <div className="serif" style={{ fontSize: 13.5, fontWeight: 700, color: t.ink }}>{label}{required && <span style={{ color: '#c0532f', marginLeft: 3 }}>*</span>}</div>
        {optional && <div className="mono" style={{ fontSize: 10, letterSpacing: 1, color: t.mutedSoft }}>选填</div>}
        {required && <div className="mono" style={{ fontSize: 10, letterSpacing: 1, color: '#c0532f' }}>必填</div>}
      </div>
      {children}
      {hint && <div style={{ fontSize: 11, color: t.mutedSoft, marginTop: 6, lineHeight: 1.6, textWrap: 'pretty' }}>{hint}</div>}
    </div>
  );
}

// 参与方式 · 分段选择器
function V04ModePicker({ t, value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 7 }}>
      {V04_MODES.map(m => {
        const on = value === m.id;
        return (
          <button key={m.id} onClick={() => onChange(m.id)} style={{
            flex: 1, padding: '9px 4px', borderRadius: 10, cursor: 'pointer',
            border: `1.5px solid ${on ? t.primary : t.divider}`,
            background: on ? (t.paper ? 'rgba(237,194,51,0.18)' : '#eef4e8') : t.card,
            fontFamily: '"Noto Sans SC", system-ui',
          }}>
            <div className="serif" style={{ fontSize: 13, fontWeight: 700, color: on ? t.primary : t.ink }}>{m.k}</div>
          </button>
        );
      })}
    </div>
  );
}

// 想拍 / 想讲的东西（按 mode 切换文案；watch 不显示）
function V04ItemBlock({ t, person, onChange }) {
  if (person.mode === 'watch') {
    return (
      <div style={{ marginTop: 4 }}>
        <V04Field t={t} label="一句话自我介绍" required hint="简单介绍一下自己，或说说为什么想来。一两句就好。">
          <textarea style={v04Input(t, { height: 72, padding: '11px 14px', lineHeight: 1.6, resize: 'none' })}
            value={person.selfIntro} onChange={e => onChange('selfIntro', e.target.value)}
            placeholder="最近刚结束一段关系，想来听听别人怎么告别。" />
        </V04Field>
      </div>
    );
  }
  const story = person.mode === 'story';
  return (
    <div style={{ marginTop: 4 }}>
      <V04Field t={t} label={story ? '故事的主角' : '拍品名称'} required={!story} optional={story}>
        <input style={v04Input(t)} value={person.itemName} onChange={e => onChange('itemName', e.target.value)}
          placeholder={story ? '一封信 / 一张票根 / 一个人……' : '考研笔记 / 旧吉他 / 前任送的杯子……'} />
      </V04Field>
      <V04Field t={t} label={story ? '故事介绍' : '物品简介'} required hint={story ? '这是一段怎样的故事？你想告别的是什么？' : '它是什么？和你之间有过什么故事？三两句就好。'}>
        <textarea style={v04Input(t, { height: 80, padding: '11px 14px', lineHeight: 1.6, resize: 'none' })}
          value={person.itemDesc} onChange={e => onChange('itemDesc', e.target.value)}
          placeholder={story ? '那段日子我一直没能好好告别，想在这里讲出来。' : '陪我熬过整个考研那年，现在它该去陪下一个人了。'} />
      </V04Field>
      {/* 匿名：交给主理人代讲 */}
      <button onClick={() => onChange('anon', !person.anon)} style={{
        display: 'flex', alignItems: 'center', gap: 9, width: '100%', textAlign: 'left',
        padding: '10px 12px', borderRadius: 11, cursor: 'pointer', marginBottom: 2,
        background: person.anon ? (t.paper ? 'rgba(79,125,51,0.1)' : '#eef4e8') : t.bg,
        border: `1px solid ${person.anon ? t.primary : t.divider}`,
        fontFamily: '"Noto Sans SC", system-ui',
      }}>
        <span style={{
          width: 18, height: 18, borderRadius: 5, flexShrink: 0,
          border: `2px solid ${person.anon ? t.primary : t.mutedSoft}`,
          background: person.anon ? t.primary : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 12, fontWeight: 800, lineHeight: 1,
        }}>{person.anon ? '✓' : ''}</span>
        <span style={{ fontSize: 12.5, color: t.text, lineHeight: 1.5 }}>
          希望<b style={{ color: t.ink }}>匿名</b>：不上台，交给主理人代你讲出来
        </span>
      </button>
    </div>
  );
}

function ScreenSignupV04() {
  const t = window.V04_THEMES.green;
  const cur = window.DCT_DATA.getById('vol04');

  const blank = () => ({ name: '', wechat: '', mode: 'item', itemName: '', itemDesc: '', selfIntro: '', anon: false });
  const [me, setMe] = React.useState(blank);
  const [friends, setFriends] = React.useState([]);

  const total = 1 + friends.length;
  const fee = total * 88;

  const setMeField = (k, v) => setMe(p => ({ ...p, [k]: v }));
  const setFriendField = (i, k, v) => setFriends(fs => fs.map((f, idx) => idx === i ? { ...f, [k]: v } : f));
  const addFriend = () => { if (friends.length < 5) setFriends(fs => [...fs, blank()]); };
  const removeFriend = (i) => setFriends(fs => fs.filter((_, idx) => idx !== i));

  const wantsCount = [me, ...friends].filter(p => p.mode !== 'watch').length;

  return (
    <div style={{ background: t.bg, height: '100%', overflowY: 'auto', position: 'relative' }}>
      {/* 顶部草绿条 + 标题 */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(180deg, #4f7d33 0%, #5f9140 100%)',
        paddingTop: 54, paddingBottom: 24,
      }}>
        <V04Paper t={t} />
        <div style={{ position: 'relative', minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 16px', gap: 10 }}>
          <img src="assets/logo.png" alt="DCT" style={{ width: 32, height: 32, borderRadius: 16, background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }} />
          <div style={{ fontSize: 15, fontWeight: 600, color: '#fffdf4', letterSpacing: 0.5 }}>第四期 · 报名</div>
        </div>
        <div style={{ position: 'relative', padding: '12px 24px 0' }}>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: 2, color: 'rgba(255,253,244,0.78)', marginBottom: 6 }}>SIGN UP · VOL.04 · {cur.date}</div>
          <div className="serif" style={{ fontSize: 25, fontWeight: 900, color: '#fffdf4', letterSpacing: 1, lineHeight: 1.25 }}>报名「毕业」拍卖会</div>
          <div style={{ fontSize: 13, color: 'rgba(255,253,244,0.85)', marginTop: 8, lineHeight: 1.7 }}>带物、带故事、只来围观都可以。结伴来也行。</div>
        </div>
      </div>

      {/* 主报名人 · 你 */}
      <div style={{ padding: '22px 22px 0' }}>
        <div className="mono" style={{ fontSize: 10.5, letterSpacing: 3, color: t.muted, marginBottom: 14 }}>YOUR INFO · 你的信息</div>
        <V04Field t={t} label="怎么称呼你">
          <input style={v04Input(t)} value={me.name} onChange={e => setMeField('name', e.target.value)} placeholder="昵称 / 名字" />
        </V04Field>
        <V04Field t={t} label="联系方式" hint="用于报名确认与当晚通知">
          <input style={v04Input(t)} value={me.wechat} onChange={e => setMeField('wechat', e.target.value)} placeholder="微信号 / 手机号" />
        </V04Field>
        <V04Field t={t} label="你的参与方式">
          <V04ModePicker t={t} value={me.mode} onChange={v => setMeField('mode', v)} />
        </V04Field>
        <V04ItemBlock t={t} person={me} onChange={(k, v) => setMeField(k, v)} />
      </div>

      {/* 同行的朋友 · 每位独立登记 */}
      <div style={{ padding: '14px 22px 0' }}>
        <div style={{ height: 0.5, background: t.divider, margin: '4px 0 16px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: 3, color: t.muted }}>WITH FRIENDS · 同行的朋友</div>
          {friends.length > 0 && (
            <span className="mono" style={{ fontSize: 10, color: t.primary, background: t.tagBg, padding: '2px 7px', borderRadius: 8 }}>{friends.length} 位</span>
          )}
        </div>
        <div style={{ fontSize: 11.5, color: t.mutedSoft, lineHeight: 1.65, marginBottom: 14, textWrap: 'pretty' }}>
          结伴来的朋友，每位单独登记称呼和联系方式——TA 也可以自己带东西来拍、来讲。
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {friends.map((f, i) => (
            <div key={i} style={{
              position: 'relative', borderRadius: 16, padding: '16px 16px 6px',
              background: t.card, border: `1px solid ${t.divider}`,
              boxShadow: t.paper ? '0 4px 14px rgba(120,95,40,0.07)' : '0 4px 14px rgba(20,50,100,0.05)',
              animation: 'v04slidein .26s cubic-bezier(.22,1,.36,1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
                <div className="serif" style={{
                  width: 26, height: 26, borderRadius: 13, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: t.tagBg, color: t.tagInk, fontSize: 13, fontWeight: 800, border: `0.5px solid ${t.tagBorder}`,
                }}>{i + 2}</div>
                <div className="serif" style={{ fontSize: 14.5, fontWeight: 800, color: t.ink, flex: 1 }}>同行的朋友 · 第 {i + 2} 位</div>
                <button onClick={() => removeFriend(i)} aria-label="移除" style={{
                  width: 28, height: 28, borderRadius: 14, border: `1px solid ${t.divider}`,
                  background: t.bg, color: t.mutedSoft, fontSize: 16, cursor: 'pointer', lineHeight: 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>×</button>
              </div>
              <V04Field t={t} label="TA 怎么称呼">
                <input style={v04Input(t)} value={f.name} onChange={e => setFriendField(i, 'name', e.target.value)} placeholder="朋友的昵称 / 名字" />
              </V04Field>
              <V04Field t={t} label="TA 的联系方式">
                <input style={v04Input(t)} value={f.wechat} onChange={e => setFriendField(i, 'wechat', e.target.value)} placeholder="微信号 / 手机号" />
              </V04Field>
              <V04Field t={t} label="TA 的参与方式">
                <V04ModePicker t={t} value={f.mode} onChange={v => setFriendField(i, 'mode', v)} />
              </V04Field>
              <V04ItemBlock t={t} person={f} onChange={(k, v) => setFriendField(i, k, v)} />
            </div>
          ))}
        </div>

        {/* 添加同行的朋友 */}
        <button onClick={addFriend} disabled={friends.length >= 5} style={{
          marginTop: 12, width: '100%', height: 48, borderRadius: 14, cursor: friends.length >= 5 ? 'default' : 'pointer',
          border: `1.5px dashed ${friends.length >= 5 ? t.divider : t.primary}`,
          background: 'transparent', color: friends.length >= 5 ? t.mutedSoft : t.primary,
          fontSize: 14, fontWeight: 700, fontFamily: '"Noto Sans SC", system-ui',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          {friends.length >= 5 ? '最多 6 人一组' : <><span style={{ fontSize: 19, lineHeight: 1 }}>＋</span> 添加一位同行的朋友</>}
        </button>

        {/* 可空着 / 后期登录网页修改 */}
        <div style={{
          marginTop: 14, display: 'flex', alignItems: 'flex-start', gap: 10,
          padding: '12px 14px', borderRadius: 12,
          background: t.paper ? 'rgba(79,125,51,0.08)' : '#eef4e8', border: `0.5px solid ${t.divider}`,
        }}>
          <div style={{ paddingTop: 2 }}><V04Bullet size={10} color={t.primary} /></div>
          <div style={{ fontSize: 12, color: t.textSoft, lineHeight: 1.75, textWrap: 'pretty' }}>
            带物来拍 / 只讲故事的朋友，<b style={{ color: t.ink }}>拍品与介绍请填写完整</b>，方便我们提前筛选。填完后仍可
            <span style={{ color: t.primary, fontWeight: 600 }}>登录网页补充或修改</span>——临时改主意也来得及。
          </div>
        </div>
      </div>

      {/* 提交 */}
      <div style={{ padding: '20px 18px 40px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '12px 16px', borderRadius: 14, marginBottom: 14,
          background: t.card, border: `1px solid ${t.divider}`,
        }}>
          <div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: 1.5, color: t.muted }}>共 {total} 位报名 · {wantsCount} 位想带东西</div>
            <div className="serif" style={{ fontSize: 18, fontWeight: 800, color: t.ink, marginTop: 2 }}>合计 ¥{fee}<span style={{ fontSize: 11, fontWeight: 400, color: t.muted, marginLeft: 6 }}>含甜品 + 饮品</span></div>
          </div>
          <div className="serif" style={{ fontSize: 13, color: t.primary, fontWeight: 700 }}>88 / 位</div>
        </div>
        <button style={{
          width: '100%', height: 54, borderRadius: 27, border: 'none',
          background: `linear-gradient(180deg, ${t.ctaFrom} 0%, ${t.ctaTo} 100%)`,
          color: '#fff', fontSize: 16, fontWeight: 700, letterSpacing: 3,
          fontFamily: '"Noto Sans SC", system-ui', boxShadow: `0 8px 22px ${t.ctaShadow}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <V04Bullet size={12} color={t.accentHi} /> 提交报名（{total} 位）<V04Bullet size={12} color={t.accentHi} />
        </button>
        <div style={{ marginTop: 10, textAlign: 'center', fontSize: 11.5, color: t.mutedSoft, lineHeight: 1.6 }}>
          名额有限，先到先得 · 我们会在<span style={{ color: t.primary, fontWeight: 600 }}>活动开始前 2 天统一回复报名情况</span>
        </div>
      </div>

      <style>{`@keyframes v04slidein { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}

Object.assign(window, { ScreenSignupV04 });
