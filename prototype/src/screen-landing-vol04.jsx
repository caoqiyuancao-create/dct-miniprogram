// Screen · 本期着陆 · 第四期「毕业」拍卖会（DCT 暑期特辑）
// 与前三期不同：本期不是"主讲人 + 四问"，而是一场拍卖 / 故事会。
// 主题：人要开始新的旅程，物品也有自己的道路。
// theme 可选 'navy'（延续 DCT 品牌）或 'green'（暑期特辑视觉）。

const V04_THEMES = {
  navy: {
    name: 'navy',
    label: '墨蓝 · 延续 DCT 品牌',
    bg: '#f6f8fc', card: '#ffffff',
    ink: '#0f2855', primary: '#1a3a78', primarySoft: '#2c5ca0',
    text: '#2a3d5c', textSoft: '#3d5f94', muted: '#55709a', mutedSoft: '#6b7a91',
    accent: '#c9a24a', accentHi: '#e9b949',
    divider: '#e3e9f3',
    heroFrom: '#0c1f3d', heroVia: '#14305a', heroTo: '#1f4488', heroInk: '#ffffff',
    heroSub: 'rgba(255,255,255,0.72)',
    tagBg: 'rgba(233,185,73,0.16)', tagInk: '#e9b949', tagBorder: 'rgba(233,185,73,0.4)',
    markStyle: 'underline', markInk: '#0f2855',
    warmFrom: '#fbf6ec', warmTo: '#f5e8d0', warmInk: '#6b4c1e', warmText: '#8a6a2e', warmLine: '#e0d2b0',
    posterFrame: '#0c1f3d',
    paper: false,
    ctaFrom: '#2c5ca0', ctaTo: '#1a3a78', ctaShadow: 'rgba(26,58,120,0.32)',
  },
  green: {
    name: 'green',
    label: '绿 · 暑期特辑',
    bg: '#f4ecd6', card: '#fffdf4',
    ink: '#2c451c', primary: '#4f7d33', primarySoft: '#5f9140',
    text: '#48542f', textSoft: '#5c6a3e', muted: '#8a8460', mutedSoft: '#9a936e',
    accent: '#c79e1c', accentHi: '#edc233',
    divider: '#e6dab9',
    heroFrom: '#3a5b20', heroVia: '#4f7d33', heroTo: '#62924a', heroInk: '#fffdf4',
    heroSub: 'rgba(255,253,244,0.78)',
    tagBg: 'rgba(237,194,51,0.26)', tagInk: '#6f5410', tagBorder: 'rgba(124,90,18,0.28)',
    markStyle: 'highlight', markInk: '#2c451c', markBg: 'rgba(237,194,51,0.6)',
    warmFrom: '#efe1bf', warmTo: '#e6d2a4', warmInk: '#6b4a1e', warmText: '#876a30', warmLine: '#dcc79a',
    posterFrame: '#3a5b20',
    paper: true,
    ctaFrom: '#5f9140', ctaTo: '#3f6b25', ctaShadow: 'rgba(63,107,37,0.34)',
  },
};

// 纸纹叠层（绿特辑用）
function V04Paper({ t }) {
  if (!t.paper) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5, mixBlendMode: 'multiply',
      backgroundImage:
        'repeating-linear-gradient(0deg, rgba(120,95,40,0.05) 0 1px, transparent 1px 4px),' +
        'repeating-linear-gradient(90deg, rgba(120,95,40,0.035) 0 1px, transparent 1px 3px)',
    }} />
  );
}

// 四角小星
function V04Spark({ x, y, s = 12, color = '#e9b949', o = 0.9, rot = 0 }) {
  return (
    <svg width={s} height={s} viewBox="-10 -10 20 20" style={{
      position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg)`,
    }}>
      <path d="M0,-9 L1.6,-1.6 L9,0 L1.6,1.6 L0,9 L-1.6,1.6 L-9,0 L-1.6,-1.6 Z" fill={color}/>
    </svg>
  );
}
function V04Bullet({ size = 9, color }) {
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" style={{ flexShrink: 0 }}>
      <path d="M0,-9 L1.5,-1.5 L9,0 L1.5,1.5 L0,9 L-1.5,1.5 L-9,0 L-1.5,-1.5 Z" fill={color}/>
    </svg>
  );
}

// 扎心点睛高亮（主题相关）
function Mark({ t, children }) {
  if (t.markStyle === 'highlight') {
    return <span style={{
      background: t.markBg, color: t.markInk, fontWeight: 700,
      padding: '0 3px', borderRadius: 2,
      boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
    }}>{children}</span>;
  }
  return <span style={{
    color: t.markInk, fontWeight: 700,
    backgroundImage: `linear-gradient(transparent 64%, ${t.accentHi}66 64%, ${t.accentHi}66 92%, transparent 92%)`,
  }}>{children}</span>;
}

// 圆形邮戳 / 毕业纪念章（替代扎心文字 · 用 logo）
function V04Stamp({ ring = '#4f7d33', ink = '#3a5b20', bg = '#fffdf4', size = 94, rot = -7 }) {
  const uid = React.useMemo(() => 'arc' + Math.random().toString(36).slice(2, 7), []);
  return (
    <div style={{ position: 'relative', width: size, height: size, transform: `rotate(${rot}deg)`, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 94 94" style={{ position: 'absolute', inset: 0 }}>
        <defs><path id={uid} d="M 14 47 A 33 33 0 0 1 80 47" /></defs>
        <circle cx="47" cy="47" r="44" fill={bg} stroke={ring} strokeWidth="1.5" />
        <circle cx="47" cy="47" r="39" fill="none" stroke={ring} strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        <text fontSize="8.5" letterSpacing="2" fill={ink} fontFamily="'JetBrains Mono', monospace">
          <textPath href={`#${uid}`} startOffset="50%" textAnchor="middle">DCT · SUMMER SPECIAL</textPath>
        </text>
        <text x="47" y="75" fontSize="8" letterSpacing="2.5" fill={ink} textAnchor="middle" fontFamily="'JetBrains Mono', monospace">VOL.04</text>
      </svg>
      <img src="assets/logo.png" alt="DCT" style={{ position: 'absolute', top: '45%', left: '50%', width: 34, height: 34, transform: 'translate(-50%,-50%)', borderRadius: 17 }} />
    </div>
  );
}

// 刻舟求剑 · 典故块（隐喻与纵深）
function V04Parable({ t }) {
  const p = (window.DCT_DATA.getById('vol04').parable) || {};
  return (
    <div style={{ padding: '30px 22px 0' }}>
      <div style={{
        position: 'relative', overflow: 'hidden', borderRadius: 18, padding: '24px 22px 22px',
        background: t.paper ? 'linear-gradient(150deg, #efe4c4 0%, #e7d7ad 100%)' : 'linear-gradient(150deg,#11264a,#1c3f74)',
        border: `0.5px solid ${t.paper ? t.warmLine : 'rgba(255,255,255,0.12)'}`,
        boxShadow: t.paper ? '0 12px 28px rgba(120,95,40,0.12)' : '0 12px 28px rgba(10,25,55,0.24)',
      }}>
        {/* 巨大水印「舟」 */}
        <div className="serif" style={{
          position: 'absolute', right: -14, bottom: -26, fontSize: 168, fontWeight: 900, lineHeight: 1,
          color: t.paper ? 'rgba(79,125,51,0.10)' : 'rgba(255,255,255,0.07)', pointerEvents: 'none', userSelect: 'none',
        }}>舟</div>
        <div style={{ position: 'relative' }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: 2.5, color: t.paper ? t.muted : t.accentHi, marginBottom: 11 }}>{p.from}</div>
          <div className="serif" style={{ fontSize: 23, fontWeight: 800, color: t.paper ? t.ink : t.heroInk, lineHeight: 1.4, letterSpacing: 0.5 }}>{p.title}</div>
          <div style={{ marginTop: 14, fontSize: 13, color: t.paper ? t.textSoft : t.heroSub, lineHeight: 1.95, textWrap: 'pretty' }}>{p.body}</div>
          <div className="serif" style={{
            marginTop: 18, paddingTop: 16, borderTop: `0.5px solid ${t.paper ? t.warmLine : 'rgba(255,255,255,0.16)'}`,
            fontSize: 15, fontWeight: 700, color: t.paper ? '#3a5b20' : t.heroInk, lineHeight: 1.65, letterSpacing: 0.4, textWrap: 'pretty',
          }}>{p.punch}</div>
        </div>
      </div>
    </div>
  );
}

// 胶带（washi tape · 拼贴感）
function Washi({ x, y, w = 64, h = 22, rot = 0, color = 'rgba(237,194,51,0.6)' }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      transform: `rotate(${rot}deg)`, opacity: 0.9,
      background: color,
      backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0 5px, transparent 5px 11px)',
      boxShadow: '0 1px 4px rgba(60,50,20,0.12)', pointerEvents: 'none',
    }} />
  );
}

// 主题化迷你小程序头
function V04Header({ t }) {
  const onLight = t.name === 'green';
  const c = onLight ? t.ink : t.heroInk;
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30,
      paddingTop: 54, paddingBottom: 8,
    }}>
      <div style={{
        minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', padding: '0 16px', gap: 10,
      }}>
        <img src="assets/logo.png" alt="DCT" style={{
          width: 36, height: 36, borderRadius: 18, background: '#fff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.22), 0 0 0 1.5px rgba(255,255,255,0.92)',
        }} />
        <div style={{
          fontSize: 16, fontWeight: 600, color: c, letterSpacing: 0.5,
          fontFamily: '"Noto Sans SC", system-ui',
          textShadow: onLight ? 'none' : '0 1px 3px rgba(0,0,0,0.25)',
        }}>DCT 学术沙龙</div>
        <div style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          height: 30, width: 84, borderRadius: 15,
          display: 'flex', alignItems: 'center', justifyContent: 'space-around',
          background: onLight ? 'rgba(44,69,28,0.06)' : 'rgba(255,255,255,0.16)',
          border: `0.5px solid ${onLight ? 'rgba(44,69,28,0.2)' : 'rgba(255,255,255,0.3)'}`,
          backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        }}>
          <svg width="16" height="4" viewBox="0 0 18 4"><circle cx="2" cy="2" r="1.5" fill={c}/><circle cx="9" cy="2" r="1.5" fill={c}/><circle cx="16" cy="2" r="1.5" fill={c}/></svg>
          <div style={{ width: 0.5, height: 14, background: onLight ? 'rgba(44,69,28,0.25)' : 'rgba(255,255,255,0.4)' }} />
          <svg width="13" height="13" viewBox="0 0 14 14"><circle cx="7" cy="7" r="5.5" fill="none" stroke={c} strokeWidth="1.2"/></svg>
        </div>
      </div>
    </div>
  );
}

// 区块标题（kicker + 衬线大字）
function V04SecHead({ t, kicker, title, mb = 14 }) {
  return (
    <div style={{ marginBottom: mb }}>
      {kicker && (
        <div className="mono" style={{ fontSize: 10.5, letterSpacing: 3, color: t.muted, marginBottom: 7 }}>{kicker}</div>
      )}
      {title && (
        <div className="serif" style={{ fontSize: 19, fontWeight: 700, color: t.ink, lineHeight: 1.35, letterSpacing: 0.4 }}>{title}</div>
      )}
    </div>
  );
}

function ScreenLandingV04({ theme = 'green' }) {
  const t = V04_THEMES[theme] || V04_THEMES.green;
  const D = window.DCT_DATA;
  const cur = D.getById('vol04');

  const scrollerRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);
  const [stickyVisible, setStickyVisible] = React.useState(false);
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.max(0, Math.min(1, el.scrollTop / max)) : 0);
      setStickyVisible(el.scrollTop > 340);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const PAD = '0 22px';

  return (
    <div ref={scrollerRef} style={{ background: t.bg, height: '100%', overflowY: 'auto', position: 'relative' }}>
      {/* 顶部滚动进度条 */}
      <div style={{ position: 'sticky', top: 0, height: 1.5, zIndex: 100, pointerEvents: 'none' }}>
        <div style={{ width: `${progress * 100}%`, height: '100%', background: `linear-gradient(90deg, ${t.accent}, ${t.accentHi})`, boxShadow: `0 0 6px ${t.accentHi}`, transition: 'width .05s linear' }} />
      </div>

      {/* ───────── HERO ───────── */}
      {t.name === 'green' ? <V04HeroGreen t={t} cur={cur} /> : <V04Hero t={t} cur={cur} />}

      {/* ───────── 本期海报（放到开头） ───────── */}
      <div style={{ padding: '24px 22px 0' }}>
        <div className="mono" style={{ fontSize: 11, color: t.muted, letterSpacing: 3, marginBottom: 10 }}>POSTER · 长按保存转发</div>
        <div style={{
          borderRadius: 16, overflow: 'hidden', padding: 7,
          background: t.posterFrame,
          boxShadow: t.paper ? '0 14px 30px rgba(58,91,32,0.22)' : '0 14px 30px rgba(10,25,55,0.24)',
        }}>
          <img src={cur.poster} alt="第四期海报" style={{ width: '100%', display: 'block', borderRadius: 10 }} />
        </div>
      </div>

      {/* ───────── 刻舟求剑 · 引入的故事（放到开头） ───────── */}
      <V04Parable t={t} />

      {/* ───────── 主题引子 ───────── */}
      <div style={{ padding: '26px 22px 0' }}>
        <div className="serif" style={{ fontSize: 21, fontWeight: 700, color: t.ink, lineHeight: 1.5, letterSpacing: 0.4 }}>
          毕业不一定<br />只发生在学校。
        </div>
        <div style={{ fontSize: 13.5, color: t.textSoft, marginTop: 14, lineHeight: 1.9, textWrap: 'pretty' }}>
          离开一段关系，放下一个爱好，退坑一个执念，结束一段自我消耗的时期——<Mark t={t}>也都算某种「毕业」</Mark>。
        </div>
      </div>

      {/* ───────── 带什么来（重点：故事） ───────── */}
      <div style={{ padding: '28px 22px 0' }}>
        <V04SecHead t={t} kicker="BRING A STORY · 带一个故事来" title={<>带一件，装着<Mark t={t}>故事</Mark>的旧物</>} mb={12} />
        <div style={{ fontSize: 13.5, color: t.textSoft, lineHeight: 1.85, marginBottom: 14, textWrap: 'pretty' }}>
          {cur.bringLead}{cur.bringLead2}
        </div>
        {/* 故事是重点 · 突出 */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 16,
          padding: '12px 14px', borderRadius: 12,
          background: t.paper ? 'rgba(237,194,51,0.14)' : 'rgba(201,162,74,0.1)',
          borderLeft: `2.5px solid ${t.accentHi}`,
        }}>
          <div style={{ paddingTop: 3 }}><V04Bullet size={10} color={t.accent} /></div>
          <div className="serif" style={{ fontSize: 14.5, color: t.ink, fontWeight: 700, lineHeight: 1.6, textWrap: 'pretty' }}>
            重要的从来不是那件东西——<br />是它<Mark t={t}>装着的那段故事</Mark>。
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {cur.bringExamples.map((ex, i) => (
            <div key={i} style={{
              background: t.card, borderRadius: 14, padding: '13px 14px',
              border: `0.5px solid ${t.divider}`,
              boxShadow: t.paper ? '0 3px 10px rgba(120,95,40,0.06)' : '0 4px 14px rgba(20,50,100,0.05)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
                <V04Bullet size={9} color={t.accent} />
                <div className="serif" style={{ fontSize: 14.5, fontWeight: 700, color: t.ink }}>{ex.k}</div>
              </div>
              <div style={{ fontSize: 11.5, color: t.mutedSoft, lineHeight: 1.6, textWrap: 'pretty' }}>{ex.d}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, color: t.muted, marginTop: 12, lineHeight: 1.7, textWrap: 'pretty', fontStyle: 'italic' }}>
          ——也可以是某段人生副本里，掉落在你背包里的装备。
        </div>
      </div>

      {/* ───────── 也可以只带故事来（reframe · 重点） ───────── */}
      <div style={{ padding: '26px 22px 0' }}>
        <div style={{
          position: 'relative', overflow: 'hidden', borderRadius: 18,
          padding: '22px 20px 20px',
          background: `linear-gradient(160deg, ${t.heroFrom} 0%, ${t.heroVia} 60%, ${t.heroTo} 100%)`,
          boxShadow: t.paper ? '0 16px 34px rgba(58,91,32,0.28)' : '0 16px 34px rgba(10,25,55,0.28)',
        }}>
          <V04Paper t={t} />
          <V04Spark x="86%" y={16} s={14} color={t.accentHi} o={0.9} />
          <V04Spark x="78%" y={44} s={9} color={t.accentHi} o={0.6} rot={20} />
          <div style={{ position: 'relative' }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: 3, color: t.accentHi, marginBottom: 9 }}>OR · JUST A STORY</div>
            <div className="serif" style={{ fontSize: 22, fontWeight: 800, color: t.heroInk, lineHeight: 1.35, letterSpacing: 0.6 }}>
              也可以，<br />只带一个故事来。
            </div>
            <div style={{ marginTop: 14, fontSize: 13, color: t.heroSub, lineHeight: 1.95, textWrap: 'pretty' }}>
              不一定要真的拍卖。可以只是来聊聊天，听听别人的故事，<span style={{ color: t.heroInk, fontWeight: 600 }}>围观一场别人的精神断舍离</span>。
            </div>
            <div style={{
              marginTop: 14, display: 'flex', alignItems: 'flex-start', gap: 9,
              padding: '11px 14px', borderRadius: 12,
              background: 'rgba(255,255,255,0.12)', border: '0.5px solid rgba(255,255,255,0.22)',
            }}>
              <div style={{ paddingTop: 2 }}><V04Bullet size={10} color={t.accentHi} /></div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.92)', lineHeight: 1.8, textWrap: 'pretty' }}>
                想<span style={{ color: t.accentHi, fontWeight: 700 }}>匿名</span>也行——可以把故事交给主理人，<span style={{ color: t.heroInk, fontWeight: 600 }}>代你讲出来</span>。
              </div>
            </div>
            <div style={{
              marginTop: 16, padding: '13px 15px', borderRadius: 12,
              background: 'rgba(255,255,255,0.1)', border: '0.5px solid rgba(255,255,255,0.2)',
            }}>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.92)', lineHeight: 1.85, textWrap: 'pretty' }}>
                想拍什么、想讲什么，<span style={{ color: t.accentHi, fontWeight: 600 }}>报名时再说也不迟</span>——空着来，也完全可以。
              </div>
            </div>
            <div className="serif" style={{ marginTop: 16, fontSize: 13.5, color: t.heroInk, fontWeight: 600, lineHeight: 1.6, opacity: 0.95 }}>
              本场拍卖不保证回血，<br />但也许能帮你完成一次精神断舍离。
            </div>
          </div>
        </div>
      </div>

      {/* ───────── 当晚流程 ───────── */}
      <div style={{ padding: '28px 22px 0' }}>
        <V04SecHead t={t} kicker="HOW IT GOES · 当晚流程" title="从一段讲述，到一记落槌" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {cur.steps.map((s, i) => (
            <div key={s.n} style={{
              display: 'flex', alignItems: 'center', gap: 13,
              background: t.card, borderRadius: 14, padding: '12px 15px',
              border: `0.5px solid ${t.divider}`,
            }}>
              <div className="serif" style={{
                width: 34, height: 34, borderRadius: 17, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: t.tagBg, color: t.tagInk, fontSize: 14, fontWeight: 800,
                border: `0.5px solid ${t.tagBorder}`,
              }}>{s.n}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="serif" style={{ fontSize: 15, fontWeight: 700, color: t.ink }}>{s.k}</div>
                <div style={{ fontSize: 11.5, color: t.mutedSoft, marginTop: 2, lineHeight: 1.55 }}>{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ───────── 拍卖规则 ───────── */}
      {cur.rules && (
        <div style={{ padding: '30px 22px 0' }}>
          <V04SecHead t={t} kicker={cur.rules.kicker} title={cur.rules.title} mb={12} />
          <div style={{ fontSize: 13, color: t.textSoft, lineHeight: 1.8, marginBottom: 14, textWrap: 'pretty' }}>{cur.rules.intro}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {cur.rules.items.map((it, i) => (
              <div key={i} style={{
                background: t.card, borderRadius: 14, padding: '14px 16px',
                border: `0.5px solid ${t.divider}`,
                boxShadow: t.paper ? '0 4px 12px rgba(120,95,40,0.06)' : '0 4px 14px rgba(20,50,100,0.05)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 7 }}>
                  <span className="serif" style={{
                    width: 26, height: 26, borderRadius: 13, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: t.tagBg, color: t.tagInk, fontSize: 13, fontWeight: 800, border: `0.5px solid ${t.tagBorder}`,
                  }}>{i + 1}</span>
                  <div className="serif" style={{ fontSize: 15.5, fontWeight: 800, color: t.ink, flex: 1 }}>{it.k}</div>
                  <span className="mono" style={{ fontSize: 10, letterSpacing: 1, color: t.tagInk, background: t.tagBg, padding: '3px 9px', borderRadius: 10 }}>{it.tag}</span>
                </div>
                <div style={{ fontSize: 12.5, color: t.textSoft, lineHeight: 1.8, textWrap: 'pretty' }}>{it.d}</div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 12, display: 'flex', alignItems: 'flex-start', gap: 9,
            padding: '12px 14px', borderRadius: 12,
            background: t.paper ? 'rgba(237,194,51,0.14)' : 'rgba(201,162,74,0.1)',
            borderLeft: `2.5px solid ${t.accentHi}`,
          }}>
            <div style={{ paddingTop: 3 }}><V04Bullet size={10} color={t.accent} /></div>
            <div className="serif" style={{ fontSize: 13.5, color: t.ink, fontWeight: 700, lineHeight: 1.7, textWrap: 'pretty' }}>{cur.rules.prize}</div>
          </div>
        </div>
      )}

      {/* ───────── 当晚时间表 ───────── */}
      {cur.schedule && (
        <div style={{ padding: '28px 22px 0' }}>
          <V04SecHead t={t} kicker={cur.schedule.kicker} title="一晚的节奏" mb={12} />
          <div style={{
            background: t.card, borderRadius: 16, padding: '6px 16px',
            border: `0.5px solid ${t.divider}`,
          }}>
            {cur.schedule.rows.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 14, padding: '11px 0',
                borderBottom: i < cur.schedule.rows.length - 1 ? `0.5px solid ${t.divider}` : 'none',
              }}>
                <div className="mono" style={{ fontSize: 12, color: t.primary, fontWeight: 700, letterSpacing: 0.5, width: 44, flexShrink: 0, paddingTop: 1 }}>{r.t}</div>
                <div style={{ fontSize: 13, color: t.text, lineHeight: 1.5, flex: 1, textWrap: 'pretty' }}>{r.d}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ padding: '40px 22px 0' }}>
        <div className="mono" style={{ fontSize: 11, color: t.muted, letterSpacing: 3, marginBottom: 10 }}>SPECIAL GUEST · 本场特邀</div>
        {/* 搞怪拍卖官 · 人物剪纸卡斜插在板块上 */}
        <div style={{
          position: 'relative', borderRadius: 16, overflow: 'hidden', minHeight: 208,
          background: 'linear-gradient(165deg, #efe7d4 0%, #e3d7ba 100%)',
          border: '1px solid #d2c39c',
          boxShadow: '0 16px 34px rgba(90,70,30,0.2)',
        }}>
          {/* 纸纹 */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5, mixBlendMode: 'multiply',
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(120,95,40,0.05) 0 1px, transparent 1px 4px)',
          }} />
          {/* 放射光 */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'repeating-conic-gradient(from 0deg at 78% 60%, rgba(201,162,74,0.08) 0deg 6deg, transparent 6deg 12deg)',
          }} />

          {/* 左侧文字 */}
          <div style={{ position: 'relative', zIndex: 3, padding: '16px 0 16px 18px', width: '54%' }}>
            <div className="mono" style={{ fontSize: 9.5, letterSpacing: 3, color: '#6b6354' }}>本场拍卖官</div>
            <div className="serif" style={{ fontSize: 38, fontWeight: 900, color: '#2a2620', letterSpacing: 6, marginTop: 4, lineHeight: 1 }}>曹叔</div>
            <div style={{ fontSize: 12.5, color: '#3f382b', fontWeight: 700, letterSpacing: 0.5, marginTop: 11, lineHeight: 1.5 }}>DCT 主创 · 心理治疗师</div>
            <div style={{ width: 26, height: 2, background: '#b09a6a', margin: '10px 0 9px' }} />
            <div style={{ fontSize: 13, color: '#7a7060', letterSpacing: 0.5, lineHeight: 1.5 }}>第13个人格上演</div>
            <div className="mono" style={{
              display: 'inline-block', marginTop: 8, fontSize: 15, letterSpacing: 1.5,
              background: '#2a2620', color: '#f3ecdb', padding: '5px 12px', borderRadius: 100,
              transform: 'rotate(-3deg)', boxShadow: '0 3px 8px rgba(0,0,0,0.22)', whiteSpace: 'nowrap',
            }}>限定拍卖官 · 曹良玲</div>
          </div>

          {/* 人物剪纸卡 · 斜插进板块 */}
          <img src={cur.auctioneer.cutout} alt="曹叔 · 限定拍卖官（人物剪纸卡）" style={{
            position: 'absolute', zIndex: 2, right: -14, bottom: -34, width: '52%', height: 'auto',
            transform: 'rotate(-8deg)', transformOrigin: 'center bottom',
            filter: 'drop-shadow(0 10px 16px rgba(60,45,20,0.3))',
          }} />
        </div>

        {/* 介绍语 */}
        <div style={{
          marginTop: 12, padding: '12px 14px',
          borderLeft: `2px solid ${t.accentHi}`,
          background: t.paper ? 'rgba(237,194,51,0.1)' : 'rgba(201,162,74,0.08)',
          borderRadius: '0 8px 8px 0',
        }}>
          <div className="serif" style={{ fontSize: 13.5, color: t.text, lineHeight: 1.7, textWrap: 'pretty' }}>
            <b style={{ color: t.ink }}>曹叔</b>，第 13 个人格 <b style={{ color: t.ink }}>曹良玲</b> 出演本场拍卖官。<br />旧物、旧爱、旧梦，和旧版本的你之间，把故事好好讲完。
          </div>
        </div>
      </div>

      {/* ───────── 成交证明预告 ───────── */}
      <div style={{ padding: '26px 22px 0' }}>
        <V04SecHead t={t} kicker={cur.cert.kicker + ' · CERTIFICATE'} title={cur.cert.title} mb={12} />
        <div style={{
          borderRadius: 18, overflow: 'hidden',
          border: `0.5px solid ${t.divider}`,
          background: t.card,
          boxShadow: t.paper ? '0 10px 26px rgba(120,95,40,0.1)' : '0 10px 26px rgba(20,50,100,0.08)',
        }}>
          <div style={{ position: 'relative', background: '#efe7d0' }}>
            <img src={cur.cert.img} alt="成交证明" style={{ width: '100%', display: 'block' }} />
          </div>
          <div style={{ padding: '15px 16px 16px', background: t.card }}>
            <div style={{ fontSize: 12.5, color: t.textSoft, lineHeight: 1.8, textWrap: 'pretty' }}>
              落槌之后，现场填好<span style={{ color: t.ink, fontWeight: 600 }}>物品 / 故事、原主人、新主人、成交价、它所告别的是</span><br />——一式两页，左边还能贴一张拍立得合照。
            </div>
            {cur.cert.keepInTouch && (
              <div style={{ marginTop: 14, paddingTop: 13, borderTop: `0.5px dashed ${t.divider}`, fontSize: 12.5, color: t.mutedSoft, lineHeight: 1.75, textWrap: 'pretty' }}>
                {cur.cert.keepInTouch}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ───────── 时间地点入场 ───────── */}
      <div style={{ padding: '28px 22px 0' }}>
        <div className="mono" style={{ fontSize: 11, color: t.muted, letterSpacing: 3, marginBottom: 10 }}>WHEN · WHERE · HOW</div>
        <div style={{ background: t.card, borderRadius: 16, padding: '16px 18px', border: `0.5px solid ${t.divider}` }}>
          <V04Info t={t} label="时间" value={cur.dateText} sub={cur.timeDetail} />
          <V04Sep t={t} />
          <V04Info t={t} label="地点" value={cur.location} sub={cur.locationNote} />
          <V04Sep t={t} />
          <V04Info t={t} label="入场" value={cur.price} sub={cur.priceNote} />
        </div>
      </div>

      {/* ───────── 联名菜单 · 官方手绘菜单图 ───────── */}
      <div style={{ padding: '26px 22px 0' }}>
        <div className="mono" style={{ fontSize: 11, color: t.muted, letterSpacing: 3, marginBottom: 10 }}>DCT MENU · FOR SALON #4</div>
        <div style={{
          borderRadius: 16, overflow: 'hidden', padding: 7,
          background: `linear-gradient(135deg, ${t.warmFrom} 0%, ${t.warmTo} 100%)`,
          border: `0.5px solid ${t.warmLine}`,
          boxShadow: t.paper ? '0 10px 26px rgba(120,95,40,0.1)' : '0 10px 26px rgba(20,50,100,0.07)',
        }}>
          <img src="assets/menu-vol04.jpg" alt="DCT Menu · for salon #4" style={{ width: '100%', display: 'block', borderRadius: 10 }} />
        </div>
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: t.muted, lineHeight: 1.55, fontStyle: 'italic' }}>
          <V04Bullet size={9} color={t.warmText} /> 本期不含正餐 · 建议先吃晚饭再来；更多饮品可在大众点评搜「陌生的朋友」
        </div>
      </div>

      {/* ───────── WHAT IS DCT ───────── */}
      <div style={{ padding: '28px 22px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <img src="assets/logo.png" alt="DCT" style={{ width: 46, height: 46, borderRadius: 23, flexShrink: 0 }} />
          <div>
            <div className="mono" style={{ fontSize: 10.5, color: t.muted, letterSpacing: 3 }}>WHAT IS DCT ?</div>
            <div className="serif" style={{ fontSize: 19, fontWeight: 700, color: t.ink, lineHeight: 1.25, marginTop: 2 }}>认真地胡思乱想</div>
          </div>
        </div>
        <div style={{ fontSize: 12.5, color: t.textSoft, fontStyle: 'italic', lineHeight: 1.65 }}>——用科学的态度，聊天马行空的奇思妙想</div>
        <div style={{ fontSize: 11.5, color: t.mutedSoft, marginTop: 6, letterSpacing: 0.3 }}>Doctors' Crazy Thinking · Dog, Chef &amp; Therapist</div>
        <div style={{ fontSize: 13, color: t.text, marginTop: 14, lineHeight: 1.8, textWrap: 'pretty' }}>
          一个家庭学术沙龙。这次暑期特辑，我们不请讲者、不设主题，只把客厅借给「告别」这件事——
          <Mark t={t}>人各奔前路，物各有归途</Mark>。
        </div>
        <div className="serif" style={{ fontSize: 14, color: t.primary, marginTop: 14, fontWeight: 600, letterSpacing: 0.5 }}>
          期待和你一起，把过去好好地讲完、轻轻地放下。
        </div>
      </div>

      {/* ───────── CTA ───────── */}
      <div style={{ padding: '26px 18px 92px' }}>
        <button style={{
          width: '100%', height: 54, borderRadius: 27, border: 'none',
          background: `linear-gradient(180deg, ${t.ctaFrom} 0%, ${t.ctaTo} 100%)`,
          color: '#fff', fontSize: 16, fontWeight: 700, letterSpacing: 3,
          fontFamily: '"Noto Sans SC", system-ui',
          boxShadow: `0 8px 22px ${t.ctaShadow}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <V04Bullet size={12} color={t.accentHi} />
          报名参加第四期
          <V04Bullet size={12} color={t.accentHi} />
        </button>
        <div style={{ marginTop: 10, textAlign: 'center', fontSize: 11.5, color: t.mutedSoft, lineHeight: 1.6 }}>
          带物 / 带故事 / 只来围观都可以 ·<span style={{ color: t.primarySoft }}> 报名后可随时补充物品</span>
        </div>
      </div>

      {/* ───────── 吸底浮动 CTA ───────── */}
      <div style={{ position: 'sticky', bottom: 0, marginTop: -80, pointerEvents: 'none', zIndex: 80 }}>
        <div style={{
          padding: '10px 16px 18px',
          opacity: stickyVisible ? 1 : 0,
          transform: stickyVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all .28s cubic-bezier(.22,1,.36,1)',
          pointerEvents: stickyVisible ? 'auto' : 'none',
        }}>
          <div style={{
            background: t.paper ? 'rgba(255,253,244,0.9)' : 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(20px) saturate(180%)', WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: `0.5px solid ${t.divider}`, borderRadius: 30,
            padding: '8px 8px 8px 18px', display: 'flex', alignItems: 'center', gap: 10,
            boxShadow: t.paper ? '0 12px 30px rgba(58,91,32,0.2)' : '0 12px 30px rgba(15,40,85,0.18)',
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 11, color: t.muted, letterSpacing: 1, lineHeight: 1.2 }}>VOL.04 · {cur.date.slice(5)}</div>
              <div className="serif" style={{ fontSize: 15, color: t.ink, fontWeight: 700, lineHeight: 1.2, marginTop: 2 }}>
                {cur.price.replace(' ', '')}<span style={{ fontSize: 11, fontWeight: 400, color: t.muted, marginLeft: 6 }}>含甜品+饮品</span>
              </div>
            </div>
            <button style={{
              height: 44, padding: '0 22px', borderRadius: 22, border: 'none',
              background: `linear-gradient(180deg, ${t.ctaFrom} 0%, ${t.ctaTo} 100%)`,
              color: '#fff', fontSize: 14, fontWeight: 700, letterSpacing: 2,
              fontFamily: '"Noto Sans SC", system-ui',
              boxShadow: `0 4px 12px ${t.ctaShadow}`,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <V04Bullet size={10} color={t.accentHi} /> 立即报名
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ───────── HERO · 绿暑期特辑（牛皮纸 + 撕纸拼贴） ─────────
function V04HeroGreen({ t, cur }) {
  return (
    <div style={{
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(168deg, #f3e7c6 0%, #efe1bc 50%, #ead8ac 100%)',
      paddingBottom: 30,
    }}>
      <V04Paper t={t} />

      {/* 顶部草绿撕纸带（撕边在底部） */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 150,
        background: 'linear-gradient(180deg, #4f7d33 0%, #57863a 100%)',
        clipPath: 'polygon(0 0, 100% 0, 100% 72%, 92% 80%, 80% 73%, 66% 82%, 52% 74%, 38% 83%, 24% 75%, 12% 84%, 0 76%)',
        boxShadow: '0 6px 14px rgba(58,91,32,0.22)',
      }} />
      {/* 草绿带上的细纹理 */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 150, opacity: 0.18, pointerEvents: 'none',
        clipPath: 'polygon(0 0, 100% 0, 100% 72%, 92% 80%, 80% 73%, 66% 82%, 52% 74%, 38% 83%, 24% 75%, 12% 84%, 0 76%)',
        backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 7px)',
      }} />

      <V04Header t={t} />

      {/* 胶带 + 小星点缀 */}
      <Washi x="-14px" y="166px" w={74} h={22} rot={-34} color="rgba(237,194,51,0.78)" />
      <Washi x="calc(100% - 58px)" y="150px" w={78} h={22} rot={28} color="rgba(79,125,51,0.34)" />
      <V04Spark x="14%" y={172} s={14} color="#edc233" o={0.95} />
      <V04Spark x="84%" y={228} s={16} color="#4f7d33" o={0.85} rot={14} />
      <V04Spark x="73%" y={300} s={10} color="#edc233" o={0.7} rot={-12} />

      <div style={{ position: 'relative', padding: '118px 24px 0' }}>
        {/* 期号 + 特辑标签 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 18, flexWrap: 'wrap' }}>
          <div style={{
            fontSize: 12, fontWeight: 700, letterSpacing: 1, color: '#fffdf4',
            background: '#3a5b20', padding: '5px 13px', borderRadius: 6,
            transform: 'rotate(-1.5deg)', boxShadow: '0 3px 8px rgba(58,91,32,0.28)',
            fontFamily: '"Noto Sans SC", system-ui',
          }}>DCT 暑期特辑</div>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: 2, color: '#8a7338' }}>VOL.04 · {cur.date}</div>
        </div>

        {/* 大标题 · 「毕业」拍卖会 */}
        <div className="serif" style={{ lineHeight: 1.02, letterSpacing: 1 }}>
          <div style={{ fontSize: 54, fontWeight: 900 }}>
            <span style={{ color: '#4f7d33', opacity: 0.5, fontWeight: 700 }}>「</span>
            <span style={{
              display: 'inline-block', color: '#2c451c',
              background: '#edc233', padding: '0 8px', borderRadius: 7,
              transform: 'rotate(-1deg)', boxShadow: '0 4px 12px rgba(199,158,28,0.35)',
            }}>{cur.titleQuote}</span>
            <span style={{ color: '#4f7d33', opacity: 0.5, fontWeight: 700 }}>」</span>
          </div>
          <div style={{ fontSize: 66, fontWeight: 900, color: '#43712a', marginTop: 6, textShadow: '2px 2px 0 rgba(58,91,32,0.12)' }}>拍卖会</div>
        </div>

        {/* 主题副题 */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <div style={{ paddingTop: 5 }}><V04Bullet size={11} color="#4f7d33" /></div>
          <div className="serif" style={{ fontSize: 17, color: '#2c451c', fontWeight: 600, lineHeight: 1.62, textWrap: 'pretty' }}>
            人各奔前路，<br />物各有归途。
          </div>
        </div>

        {/* 毕业纪念章 + 落槌图形 + 点睛句（填满整行） */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 16 }}>
          <V04Stamp ring="#4f7d33" ink="#3a5b20" size={92} rot={-7} />
          <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
            {/* 落槌 · 木槌图形 */}
            <svg width="120" height="74" viewBox="0 0 120 74" style={{ position: 'absolute', right: -6, top: -14, opacity: 0.92 }} aria-hidden="true">
              {/* 冲击线 */}
              <g stroke="#4f7d33" strokeWidth="3.4" strokeLinecap="round" opacity="0.85">
                <line x1="34" y1="20" x2="27" y2="11" />
                <line x1="44" y1="16" x2="42" y2="5" />
                <line x1="24" y1="28" x2="13" y2="24" />
              </g>
              {/* 槌柄 */}
              <rect x="58" y="6" width="58" height="11" rx="5.5" transform="rotate(34 58 6)" fill="#7a4a24" />
              {/* 槌头 */}
              <rect x="40" y="22" width="34" height="22" rx="5" transform="rotate(34 40 22)" fill="#9a6230" />
              <rect x="46" y="20" width="9" height="26" rx="3" transform="rotate(34 46 20)" fill="#c79e1c" />
              <rect x="66" y="32" width="9" height="26" rx="3" transform="rotate(34 66 32)" fill="#c79e1c" />
              {/* 音砧底座 */}
              <ellipse cx="40" cy="64" rx="30" ry="7" fill="#6b3f1e" />
              <rect x="22" y="54" width="36" height="11" rx="4" fill="#7a4a24" />
            </svg>
            {/* 点睛句 · 胶带高亮 */}
            <div style={{
              position: 'absolute', right: 0, bottom: -8, transform: 'rotate(-2deg)',
              background: '#edc233', color: '#3d2a08', padding: '6px 12px', borderRadius: 4,
              fontSize: 13, fontWeight: 700, letterSpacing: 0.5,
              fontFamily: '"Noto Serif SC", serif',
              boxShadow: '0 4px 10px rgba(199,158,28,0.3)',
            }}>新的旅程就要开始了</div>
          </div>
        </div>
      </div>

      {/* 底部撕纸过渡到正文 */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 22,
        background: t.bg,
        clipPath: 'polygon(0 100%, 100% 100%, 100% 38%, 88% 52%, 74% 36%, 60% 54%, 46% 38%, 32% 56%, 18% 40%, 6% 54%, 0 40%)',
      }} />
    </div>
  );
}

// ───────── HERO（题图 · 构造式 · 墨蓝） ─────────
function V04Hero({ t, cur }) {
  return (
    <div style={{
      position: 'relative', overflow: 'hidden',
      background: `linear-gradient(165deg, ${t.heroFrom} 0%, ${t.heroVia} 55%, ${t.heroTo} 100%)`,
      paddingBottom: 30,
    }}>
      <V04Paper t={t} />
      <V04Header t={t} />

      {/* 装饰星 */}
      <V04Spark x="12%" y={118} s={13} color={t.accentHi} o={0.85} />
      <V04Spark x="86%" y={150} s={16} color={t.accentHi} o={0.9} rot={12} />
      <V04Spark x="74%" y={250} s={10} color={t.accentHi} o={0.55} rot={-15} />
      <V04Spark x="20%" y={300} s={9} color={t.accentHi} o={0.5} />

      <div style={{ position: 'relative', padding: '116px 24px 0' }}>
        {/* 期号 + 特辑标签 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 16, flexWrap: 'wrap' }}>
          <div style={{
            fontSize: 11.5, fontWeight: 700, letterSpacing: 1,
            color: t.heroFrom === '#3a5b20' ? '#3a5b20' : '#0c1f3d',
            background: t.accentHi, padding: '4px 12px', borderRadius: 20,
            fontFamily: '"Noto Sans SC", system-ui',
            boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
          }}>{cur.kicker}</div>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: 2, color: t.heroSub }}>VOL.04 · {cur.date}</div>
        </div>

        {/* 大标题 */}
        <div className="serif" style={{ fontSize: 56, fontWeight: 900, color: t.heroInk, lineHeight: 1.04, letterSpacing: 2 }}>
          <span style={{ position: 'relative' }}>
            <span style={{ color: t.heroInk, opacity: 0.55, fontWeight: 700 }}>「</span>
            <span style={{
              color: t.heroFrom === '#3a5b20' ? '#3a5b20' : '#0c1f3d',
              background: t.accentHi, padding: '0 6px', borderRadius: 6,
              boxShadow: '0 3px 12px rgba(0,0,0,0.18)',
            }}>{cur.titleQuote}</span>
            <span style={{ color: t.heroInk, opacity: 0.55, fontWeight: 700 }}>」</span>
          </span>
          <br />
          <span style={{ fontSize: 60 }}>拍卖会</span>
        </div>

        {/* 主题副题 */}
        <div style={{
          marginTop: 20, display: 'flex', alignItems: 'flex-start', gap: 10,
        }}>
          <div style={{ paddingTop: 5 }}><V04Bullet size={11} color={t.accentHi} /></div>
          <div className="serif" style={{ fontSize: 16, color: t.heroInk, fontWeight: 500, lineHeight: 1.6, textWrap: 'pretty' }}>
            人各奔前路，<br />物各有归途。
          </div>
        </div>

        {/* 毕业纪念章 · logo（代替扎心文字） */}
        <div style={{ marginTop: 22 }}>
          <V04Stamp ring={t.accentHi} ink={t.heroInk} bg="rgba(255,255,255,0.08)" size={96} rot={-7} />
        </div>
      </div>

      {/* 底部柔和过渡到 bg */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
        background: `linear-gradient(180deg, transparent, ${t.bg})`, pointerEvents: 'none',
      }} />
    </div>
  );
}

function V04Info({ t, label, value, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '4px 0' }}>
      <div className="mono" style={{ fontSize: 11, color: t.muted, letterSpacing: 2, width: 34, paddingTop: 3 }}>{label}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14.5, color: t.ink, fontWeight: 500, lineHeight: 1.4 }}>{value}</div>
        {sub && <div style={{ fontSize: 11.5, color: t.mutedSoft, marginTop: 2, lineHeight: 1.5 }}>{sub}</div>}
      </div>
    </div>
  );
}
function V04Sep({ t }) { return <div style={{ height: 0.5, background: t.divider, margin: '10px 0' }} />; }

// ───────── 入口页 / 首页（DCT 品牌壳 + 本期暑期特辑卡） ─────────
// 品牌壳沿用 DCT 墨蓝（跨期恒定）；「本期报名」卡切到绿·暑期特辑，呼应 vol04。
function ScreenHomeV04({ go = () => {} }) {
  const D = window.DCT_DATA;
  const cur = D.getById('vol04');
  const g = V04_THEMES.green;
  const NAVY = '#0f2855', NAVY2 = '#1a3a78', GOLD = '#c9a24a';

  const [slogIdx, setSlog] = React.useState(0);
  const [annIdx, setAnn] = React.useState(0);
  React.useEffect(() => {
    const a = setInterval(() => setSlog(i => (i + 1) % D.brand.slogans.length), 3600);
    const b = setInterval(() => setAnn(i => (i + 1) % D.brand.announcements.length), 4800);
    return () => { clearInterval(a); clearInterval(b); };
  }, []);
  const ann = D.brand.announcements[annIdx];
  const pastN = D.getPastIssues().length;

  return (
    <div style={{ background: '#f6f8fc', height: '100%', overflowY: 'auto', position: 'relative' }}>
      {/* 品牌 hero（浅墨蓝天） */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: 'radial-gradient(120% 70% at 50% -8%, #e6eefb 0%, #eef3fb 45%, #f6f8fc 100%)',
        paddingBottom: 24,
      }}>
        {/* 透明微信头 */}
        <div style={{ paddingTop: 54 }}>
          <div style={{ minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: NAVY, letterSpacing: 0.5 }}>DCT 家庭学术沙龙</div>
          </div>
        </div>
        {/* 大 logo + 品牌 */}
        <div style={{ padding: '22px 22px 0', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <div style={{
              width: 116, height: 116, borderRadius: 58, overflow: 'hidden', background: '#fff', padding: 7,
              boxShadow: '0 20px 40px rgba(15,40,85,0.2), 0 0 0 4px rgba(255,255,255,0.9)',
            }}>
              <img src="assets/logo.png" alt="DCT" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} />
            </div>
          </div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: 6, color: NAVY2, opacity: 0.72, marginBottom: 9 }}>DOCTORS' CRAZY THINKING</div>
          <div className="serif" style={{ fontSize: 32, fontWeight: 900, color: NAVY, letterSpacing: 4, lineHeight: 1.15 }}>认真地胡思乱想</div>
          {/* slogan 轮播 */}
          <div style={{ marginTop: 14, height: 26, position: 'relative', overflow: 'hidden' }}>
            {D.brand.slogans.map((s, i) => (
              <div key={i} style={{
                position: 'absolute', inset: 0, fontSize: 12.5, color: '#3d5f94', letterSpacing: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: i === slogIdx ? 1 : 0, transform: i === slogIdx ? 'translateY(0)' : 'translateY(8px)',
                transition: 'all .6s ease',
              }}>
                <V04Bullet size={8} color={GOLD} />
                <span style={{ margin: '0 10px' }}>{s}</span>
                <V04Bullet size={8} color={GOLD} />
              </div>
            ))}
          </div>
        </div>
        {/* 公告条 */}
        <div style={{ padding: '24px 18px 0' }}>
          <div style={{
            background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
            border: '0.5px solid rgba(15,40,85,0.1)', borderRadius: 14, padding: '10px 14px',
            display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden', height: 40,
          }}>
            <div className="mono" style={{
              fontSize: 9.5, color: '#fff', background: ann.type === 'signup' ? g.primary : NAVY2,
              padding: '3px 7px', borderRadius: 4, letterSpacing: 1.5, flexShrink: 0, fontWeight: 600,
            }}>{ann.type === 'signup' ? 'OPEN' : 'NEWS'}</div>
            <div style={{ flex: 1, minWidth: 0, position: 'relative', height: 18 }}>
              {D.brand.announcements.map((a, i) => (
                <div key={i} style={{
                  position: 'absolute', inset: 0, fontSize: 12.5, color: NAVY,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  opacity: i === annIdx ? 1 : 0, transform: i === annIdx ? 'translateY(0)' : 'translateY(6px)',
                  transition: 'all .5s ease',
                }}>
                  {a.text}{a.date && <span style={{ color: '#6b7a91', marginLeft: 8, fontSize: 11 }}>{a.date}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 本期报名 · 绿暑期特辑 */}
      <div style={{ padding: '24px 18px 0' }}>
        <div onClick={() => go('landing')} style={{
          position: 'relative', overflow: 'hidden', borderRadius: 20, cursor: 'pointer',
          background: `linear-gradient(135deg, ${g.heroFrom} 0%, ${g.heroVia} 55%, ${g.heroTo} 100%)`,
          boxShadow: '0 14px 30px rgba(58,91,32,0.3)', padding: '18px 18px',
          display: 'flex', gap: 14, alignItems: 'stretch',
        }}>
          <V04Paper t={g} />
          <V04Spark x="74%" y={14} s={13} color={g.accentHi} o={0.9} />
          <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: '#3a5b20', background: g.accentHi, padding: '3px 9px', borderRadius: 20 }}>暑期特辑</span>
              <span className="mono" style={{ fontSize: 10, letterSpacing: 1.5, color: 'rgba(255,253,244,0.82)' }}>VOL.04 · 报名开放中</span>
            </div>
            <div className="serif" style={{ fontSize: 24, fontWeight: 900, color: g.heroInk, lineHeight: 1.15, letterSpacing: 0.5 }}>
              「<span style={{ color: '#2c451c', background: g.accentHi, padding: '0 5px', borderRadius: 5 }}>毕业</span>」拍卖会
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,253,244,0.85)', marginTop: 9, lineHeight: 1.55, textWrap: 'pretty' }}>{cur.subtitle}</div>
            <div className="mono" style={{ marginTop: 11, fontSize: 11, letterSpacing: 1, color: 'rgba(255,253,244,0.7)' }}>{cur.dateText.replace('2026 年 ', '').replace(' 日', '日')}</div>
          </div>
          {/* 海报缩略 */}
          <div style={{ position: 'relative', width: 78, flexShrink: 0, borderRadius: 12, overflow: 'hidden', alignSelf: 'center', boxShadow: '0 6px 16px rgba(0,0,0,0.25)', border: '2px solid rgba(255,253,244,0.5)' }}>
            <img src={cur.poster} alt="第四期海报" style={{ width: '100%', display: 'block' }} />
          </div>
          <div style={{
            position: 'absolute', right: 14, bottom: 14, width: 26, height: 26, borderRadius: 13,
            background: 'rgba(255,255,255,0.18)', border: '0.5px solid rgba(255,255,255,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="7" height="12" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
          </div>
        </div>

        {/* 两个次级入口 */}
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          {[
            { k: 'ABOUT', t: '关于 DCT', b: '创办的故事', go: 'about' },
            { k: 'ARCHIVE', t: '往期回顾', b: `已有 ${pastN} 期`, go: 'review' },
          ].map(e => (
            <div key={e.k} onClick={() => go(e.go)} style={{
              flex: 1, background: '#fff', borderRadius: 18, padding: '15px 16px', minHeight: 92,
              border: '0.5px solid #e3e9f3', boxShadow: '0 2px 8px rgba(15,40,85,0.04)', cursor: 'pointer',
            }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: 2.5, color: '#55709a', opacity: 0.7, marginBottom: 6 }}>{e.k}</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 700, color: NAVY, letterSpacing: 0.5 }}>{e.t}</div>
              <div style={{ fontSize: 12, marginTop: 6, color: '#55709a' }}>{e.b}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '38px 22px 48px', textAlign: 'center' }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: 3, color: '#8496b3' }}>EST.2026 · CHENGDU · IN A LIVING ROOM</div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenLandingV04, ScreenHomeV04, V04_THEMES });
