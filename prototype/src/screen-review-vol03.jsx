// Screen — Vol.03 Review Detail · 医美热时代的冷思考
// 数据驱动：读取 issue.recap 渲染。被 ScreenReviewDetail 在 recap.variant === 'vol03-cool' 时委托调用。
// 调性：冷思考——墨蓝 / 钢蓝为骨，暖琥珀（凝视·欲望·扎心）为点。

function Vol03Detail({ go, issue, theme = 'cool' }) {
  const r = issue.recap;
  const FONTS = {
    serif: '"Noto Serif SC","STSong",serif',
    sans: '"Noto Sans SC",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',
    mono: '"JetBrains Mono",ui-monospace,monospace',
  };
  const PALETTES = {
    // 冷思考 · 墨蓝（默认）
    cool: {
      bg: '#eaeef6', paper: '#ffffff', navy: '#1a3a78', navyDk: '#0f2855', ink: '#26344c',
      steel: '#5f7da6', steelHi: '#8aa3c6', ice: '#d7e3f3', silver: '#c3d2e6',
      ember: '#c2693f', emberHi: '#e0a06a', emberSoft: '#f0cda6', muted: '#7385a3',
    },
    // 纸刊 · 暖调（探索版）
    warm: {
      bg: '#f1ebdf', paper: '#fffdf7', navy: '#5a4632', navyDk: '#2f2419', ink: '#3a3128',
      steel: '#9a8a6a', steelHi: '#b3a384', ice: '#e6dcc6', silver: '#d8c9a8',
      ember: '#a8502f', emberHi: '#c98a4a', emberSoft: '#e8d2a8', muted: '#9a8c72',
    },
  };
  const T = { ...FONTS, ...(PALETTES[theme] || PALETTES.cool) };

  // 细十字 / 思考标记
  const Plus = ({ size = 12, color = T.steel, o = 1 }) => (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ opacity: o, flexShrink: 0 }}>
      <path d="M6 0.5V11.5M0.5 6H11.5" stroke={color} strokeWidth="1.2" />
    </svg>
  );
  const Kicker = ({ children, color = T.steel }) => {
    if (theme === 'warm') {
      const parts = String(children).split('·');
      const num = (parts[0] || '').trim();
      const label = parts.slice(1).join('·').trim();
      return (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 11, marginBottom: 18 }}>
          <span style={{ fontFamily: T.serif, fontSize: 15, fontWeight: 900, color: T.ember, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>{num}</span>
          <span className="mono" style={{ fontSize: 10, letterSpacing: 3, color: T.navyDk, whiteSpace: 'nowrap' }}>{label}</span>
          <span style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${T.ember}99, ${T.steelHi}44 60%, transparent)` }} />
        </div>
      );
    }
    return (
      <div className="mono" style={{ fontSize: 10, color, letterSpacing: 4, marginBottom: 14, fontFamily: T.mono }}>{children}</div>
    );
  };

  return (
    <div style={{
      background: T.bg, minHeight: '100%', position: 'relative', fontFamily: T.sans, color: T.ink,
      backgroundImage: theme === 'warm'
        ? 'repeating-linear-gradient(45deg, rgba(120,90,40,0.028) 0 1.5px, transparent 1.5px 5px), repeating-linear-gradient(-45deg, rgba(120,90,40,0.02) 0 1.5px, transparent 1.5px 6px)'
        : 'none',
    }}>
      <WxHeader title={`回顾 · VOL.0${issue.number}`} dark transparent />

      {/* ═════ HERO · 海报全幅（海报自带标题，不再叠字）═════ */}
      <div style={{ position: 'relative', overflow: 'hidden', background: '#0c1a36' }}>
        <img src={r.heroImg} alt={issue.title} style={{ width: '100%', display: 'block' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(180deg, rgba(8,20,46,0.72) 0%, transparent 100%)', pointerEvents: 'none' }} />
        <div style={{
          position: 'absolute', top: 56, left: 22, right: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: T.mono, fontSize: 10, color: T.silver, letterSpacing: 3,
        }}>
          <span>DCT · VOL.0{issue.number} · 回顾</span>
          <span style={{ opacity: 0.85 }}>{issue.date}</span>
        </div>
        <div style={{
          position: 'absolute', top: 92, left: 22, display: 'inline-flex', alignItems: 'center', gap: 7,
          padding: '5px 11px', background: T.ember, color: '#fff', fontFamily: T.mono, fontSize: 9.5, letterSpacing: 2, borderRadius: 2,
        }}>
          <Plus size={9} color="#fff" /> {r.heroBadge}
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: `linear-gradient(180deg, transparent, ${T.bg})`, pointerEvents: 'none' }} />
      </div>

      {/* ═════ 报头横条（纸刊·暖调）═════ */}
      {theme === 'warm' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 26px 0' }}>
          <span style={{ flex: 1, height: 1, background: T.steelHi }} />
          <span className="mono" style={{ fontSize: 9.5, letterSpacing: 3, color: T.navyDk, whiteSpace: 'nowrap' }}>DCT · ACADEMIC REVIEW · No.0{issue.number}</span>
          <span style={{ flex: 1, height: 1, background: T.steelHi }} />
        </div>
      )}

      {/* ═════ 引子 ═════ */}
      <div style={{ padding: '26px 26px 0' }}>
        <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 900, color: T.navyDk, lineHeight: 1.4, letterSpacing: 0.5 }}>
          {r.heroTitle[0]}{r.heroTitle[1]}<span style={{ color: T.ember }}>{r.heroTitleHl}</span>
        </div>
        <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 13, color: T.muted, marginTop: 12, lineHeight: 1.7, textWrap: 'pretty' }}>{r.heroSub}</div>
      </div>

      {/* ═════ § 00 · 搬出客厅 ═════ */}
      <div style={{ padding: '36px 26px 0' }}>
        <Kicker>{r.venue.kicker}</Kicker>
        <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 900, color: T.navyDk, lineHeight: 1.4, letterSpacing: 0.5 }}>
          {r.venue.title[0]}<br />{r.venue.title[1]}
        </div>
        {theme === 'warm' ? (
          <div style={{ fontSize: 13.5, color: T.ink, lineHeight: 1.95, marginTop: 16, textWrap: 'pretty' }}>
            <span style={{ float: 'left', fontFamily: T.serif, fontSize: 48, fontWeight: 900, color: T.ember, lineHeight: 0.82, marginRight: 9, marginTop: 5 }}>{r.venue.body.charAt(0)}</span>
            {r.venue.body.slice(1)}
          </div>
        ) : (
          <div style={{ fontSize: 13.5, color: T.ink, lineHeight: 1.95, marginTop: 16, textWrap: 'pretty' }}>{r.venue.body}</div>
        )}
        <div style={{
          marginTop: 16, padding: '13px 16px', background: T.paper, borderRadius: 4,
          borderLeft: `2px solid ${T.ember}`, fontSize: 13, color: T.navyDk, fontWeight: 600, lineHeight: 1.75, textWrap: 'pretty',
          boxShadow: '0 4px 14px rgba(15,40,85,0.05)',
        }}>{r.venue.thanks}</div>
      </div>
      <div style={{ padding: '20px 22px 0' }}>
        <img src={r.venue.img} alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 4, boxShadow: '0 10px 24px rgba(15,40,85,0.22)' }} />
        <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 11, color: T.muted, marginTop: 9, textAlign: 'center', letterSpacing: 0.5 }}>{r.venue.caption}</div>
      </div>

      {/* ═════ SPEAKER ═════ */}
      <div style={{ padding: '34px 22px 0' }}>
        <div style={{ background: T.navyDk, borderRadius: 6, overflow: 'hidden', boxShadow: '0 14px 30px rgba(15,40,85,0.3)' }}>
          <img src={r.spk.img} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{ padding: '18px 20px 22px' }}>
            <div className="mono" style={{ fontSize: 9.5, letterSpacing: 3, color: T.emberHi }}>{r.spk.kicker}</div>
            <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 800, color: '#fff', marginTop: 5, letterSpacing: 1 }}>
              {r.spk.name}<span style={{ fontSize: 12, fontWeight: 400, color: T.silver, marginLeft: 10 }}>{r.spk.role}</span>
            </div>
            <div style={{ fontFamily: T.serif, fontSize: 16.5, fontWeight: 700, color: '#fff', lineHeight: 1.7, letterSpacing: 0.4, marginTop: 14, textWrap: 'pretty' }}>{r.spk.lead}</div>
            <div style={{ fontSize: 12.5, color: T.silver, lineHeight: 1.9, marginTop: 12, textWrap: 'pretty' }}>{r.spk.body}</div>
          </div>
        </div>
      </div>

      {/* ═════ § 01 · 回到现场 ═════ */}
      <div style={{ padding: '38px 26px 0' }}>
        <Kicker>{r.s1.kicker}</Kicker>
        <div style={{ fontFamily: T.serif, fontSize: 23, fontWeight: 900, color: T.navyDk, lineHeight: 1.42, letterSpacing: 0.5 }}>
          {r.s1.title[0]}<br />{r.s1.title[1]}<span style={{
            color: T.ember, background: `linear-gradient(180deg, transparent 62%, ${T.emberSoft}cc 62%, ${T.emberSoft}cc 92%, transparent 92%)`,
          }}>{r.s1.titleHl}</span>
        </div>
        <div style={{ fontSize: 13.5, color: T.ink, opacity: 0.85, lineHeight: 1.95, marginTop: 14, textWrap: 'pretty' }}>{r.s1.body}</div>
      </div>

      {/* ═════ 大金句 1（深蓝卡 + slide）═════ */}
      <div style={{ padding: '28px 22px 0' }}>
        <div style={{
          background: `linear-gradient(150deg, ${T.navy} 0%, ${T.navyDk} 100%)`, color: '#fff',
          borderRadius: 6, padding: '30px 24px 26px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', right: -28, top: -28, width: 150, height: 150, borderRadius: 75, background: `radial-gradient(circle, ${T.steel}55 0%, transparent 70%)` }} />
          <div style={{ fontFamily: T.serif, fontSize: 66, color: T.emberHi, lineHeight: 0.5, opacity: 0.7, position: 'relative' }}>"</div>
          <div style={{ fontFamily: T.serif, fontSize: 17.5, fontWeight: 700, lineHeight: 1.95, letterSpacing: 0.5, marginTop: 6, whiteSpace: 'pre-line', position: 'relative', textWrap: 'balance' }}>{r.quote1}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20, paddingTop: 14, borderTop: `0.5px solid ${T.steelHi}55`, position: 'relative' }}>
            <Plus size={10} color={T.emberHi} />
            <div className="mono" style={{ fontSize: 9.5, color: T.silver, letterSpacing: 2 }}>VOL.0{issue.number} · 现场金句</div>
          </div>
        </div>
        <img src={r.slideImg} alt="" style={{ width: '100%', borderRadius: 4, marginTop: 12, boxShadow: '0 10px 24px rgba(15,40,85,0.2)' }} />
        <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 11, color: T.muted, marginTop: 9, textAlign: 'center' }}>当晚现场 · 三块屏，三段追问</div>
      </div>

      {/* ═════ § 02 · 凝视是双向的 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Kicker color={T.ember}>{r.s2.kicker}</Kicker>
        <div style={{ fontSize: 13.5, color: T.ink, opacity: 0.85, lineHeight: 1.95, textWrap: 'pretty' }}>{r.s2.body1}</div>
        <div style={{ fontSize: 13.5, color: T.ink, opacity: 0.85, lineHeight: 1.95, marginTop: 12, textWrap: 'pretty' }}>{r.s2.body2}</div>
        <div style={{ fontFamily: T.serif, fontSize: 18, fontWeight: 800, color: T.navyDk, lineHeight: 1.75, marginTop: 18, letterSpacing: 0.4, textWrap: 'pretty' }}>
          {r.s2.hl}
        </div>
        {/* 手写体扎心 aside */}
        <div style={{
          marginTop: 20, marginLeft: 'auto', maxWidth: 260, padding: '12px 16px', position: 'relative',
          transform: 'rotate(-1.2deg)', background: `linear-gradient(180deg, ${T.emberSoft}66, ${T.emberSoft}33)`,
          border: `1px dashed ${T.ember}`, borderRadius: 4,
        }}>
          <div style={{ fontFamily: T.serif, fontSize: 13.5, color: '#9a4a26', fontWeight: 700, lineHeight: 1.7, fontStyle: 'italic', textWrap: 'pretty' }}>
            {r.s2.aside}
          </div>
        </div>
      </div>

      {/* ═════ § 03 · 第三者的目光 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Kicker>{r.s3.kicker}</Kicker>
        <div style={{ fontSize: 13.5, color: T.ink, opacity: 0.85, lineHeight: 1.95, textWrap: 'pretty' }}>{r.s3.body}</div>
        <div style={{
          marginTop: 16, paddingLeft: 16, borderLeft: `2px solid ${T.ember}`,
          fontFamily: T.serif, fontSize: 16, fontWeight: 700, color: T.navyDk, lineHeight: 1.8, letterSpacing: 0.4, textWrap: 'pretty',
        }}>{r.s3.hl}</div>
      </div>

      {/* ═════ 诗 · 这不是你的职责（居中·排版）═════ */}
      <div style={{ padding: '30px 22px 0' }}>
        <div style={{
          background: T.paper, border: `1px solid ${T.ice}`, borderRadius: 6, padding: '30px 24px 26px',
          position: 'relative', boxShadow: `5px 5px 0 ${T.ice}`, textAlign: 'center',
        }}>
          <div className="mono" style={{ fontSize: 9.5, color: T.ember, letterSpacing: 3, marginBottom: 10 }}>A POEM ON THE SCREEN</div>
          <div style={{ fontFamily: T.serif, fontSize: 60, color: T.ice, lineHeight: 0.4, height: 22 }}>“</div>
          <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 800, color: T.ink, lineHeight: 1.85, letterSpacing: 0.5, marginTop: 6 }}>
            {r.poem.lines[0]}<br />{r.poem.lines[1]}
          </div>
          <div style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 800, marginTop: 14, color: T.ember, letterSpacing: 1 }}>——{r.poem.tail}</div>
          <div style={{ marginTop: 20, paddingTop: 14, borderTop: `0.5px solid ${T.ice}` }}>
            <span style={{ fontFamily: T.serif, fontSize: 12.5, fontWeight: 700, color: T.navyDk }}>{r.poem.title}</span>
            <span className="mono" style={{ fontSize: 10, fontWeight: 400, color: T.muted, marginLeft: 8, fontStyle: 'italic' }}>{r.poem.orig}</span>
          </div>
        </div>
      </div>

      {/* ═════ § 04 · 渐行渐远 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Kicker color={T.ember}>{r.s4.kicker}</Kicker>
        <div style={{ fontFamily: T.serif, fontSize: 18, fontWeight: 700, color: T.navyDk, lineHeight: 1.8, letterSpacing: 0.4, textWrap: 'pretty' }}>{r.s4.body}</div>
        <div style={{ fontSize: 12.5, color: T.ink, opacity: 0.8, lineHeight: 1.95, marginTop: 16, textWrap: 'pretty' }}>{r.s4.note}</div>
      </div>

      {/* ═════ 大金句 2 ═════ */}
      <div style={{ padding: '30px 22px 0' }}>
        <div style={{
          background: `linear-gradient(135deg, ${T.ember} 0%, #a8542f 100%)`, color: '#fff',
          borderRadius: 6, padding: '30px 24px 26px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', left: -24, bottom: -24, width: 130, height: 130, borderRadius: 65, background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%)' }} />
          <div style={{ fontFamily: T.serif, fontSize: 66, color: 'rgba(255,255,255,0.7)', lineHeight: 0.5, opacity: 0.8, position: 'relative' }}>"</div>
          <div style={{ fontFamily: T.serif, fontSize: 17.5, fontWeight: 700, lineHeight: 1.95, letterSpacing: 0.5, marginTop: 6, whiteSpace: 'pre-line', position: 'relative', textWrap: 'balance' }}>{r.quote2}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20, paddingTop: 14, borderTop: '0.5px solid rgba(255,255,255,0.4)', position: 'relative' }}>
            <Plus size={10} color="#fff" />
            <div className="mono" style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.85)', letterSpacing: 2 }}>VOL.0{issue.number} · 现场金句</div>
          </div>
        </div>
      </div>

      {/* ═════ § 05 · 现场的人 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Kicker>{r.people.kicker}</Kicker>
        <div style={{ fontFamily: T.serif, fontSize: 20, fontWeight: 800, color: T.navyDk, lineHeight: 1.5, letterSpacing: 0.4, textWrap: 'pretty' }}>{r.people.title}</div>
        <div style={{ fontSize: 13, color: T.ink, opacity: 0.85, lineHeight: 1.95, marginTop: 14, textWrap: 'pretty' }}>{r.people.body}</div>
      </div>
      {/* ═════ § 05 · 现场的人（照片原比例·不裁主体）═════ */}
      <div style={{ padding: '18px 22px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {r.people.imgs.map((src, i) => (
            <img key={i} src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 4, boxShadow: '0 8px 20px rgba(15,40,85,0.16)' }} />
          ))}
        </div>
        <div style={{
          marginTop: 16, paddingLeft: 16, borderLeft: `2px solid ${T.ember}`,
          fontFamily: T.serif, fontSize: 15.5, fontWeight: 700, color: T.navyDk, lineHeight: 1.8, letterSpacing: 0.3, textWrap: 'pretty',
        }}>{r.people.hl}</div>
      </div>

      {/* ═════ 现场留痕 · gallery ═════ */}
      <div style={{ padding: '36px 22px 0' }}>
        <div className="mono" style={{ fontSize: 10, color: T.steel, letterSpacing: 4, marginBottom: 14, textAlign: 'center' }}>{r.gallery.kicker}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {r.gallery.items.map((it, i) => (
            <div key={i}>
              <img src={it.img} alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 4, boxShadow: '0 6px 16px rgba(15,40,85,0.16)' }} />
              <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 11, color: T.muted, marginTop: 8, lineHeight: 1.5, textAlign: 'center', textWrap: 'pretty' }}>{it.cap}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═════ 收尾 ═════ */}
      <div style={{ padding: '44px 26px 26px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 22 }}>
          {[0, 1, 2].map(i => <Plus key={i} size={12} color={T.steel} o={0.7} />)}
        </div>
        <div style={{ textAlign: 'center', fontFamily: T.serif, fontSize: 16, fontWeight: 700, color: T.ink, lineHeight: 1.95, letterSpacing: 0.3, textWrap: 'pretty' }}>
          {r.closing.lead.map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}
        </div>
        <div style={{
          margin: '30px auto 0', maxWidth: 300, padding: '24px 22px',
          background: T.navyDk, borderRadius: 6, color: '#fff', textAlign: 'center',
          boxShadow: '0 12px 28px rgba(15,40,85,0.3)',
        }}>
          <div style={{ fontFamily: T.serif, fontSize: 16.5, fontWeight: 700, lineHeight: 1.95, letterSpacing: 0.5 }}>
            {r.closing.mission.map((l, i) => (
              <React.Fragment key={i}>
                {l.includes('胡思乱想')
                  ? <>也让我们一起，<span style={{ color: T.emberHi }}>认真地胡思乱想</span>。</>
                  : l}
                <br />
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', fontFamily: T.serif, fontSize: 19, fontWeight: 800, color: T.ember, marginTop: 26, letterSpacing: 1 }}>{r.closing.invite}</div>
        <div style={{ textAlign: 'center', fontFamily: T.serif, fontStyle: 'italic', fontSize: 10.5, color: T.muted, marginTop: 18, letterSpacing: 1 }}>{r.closing.signature}</div>
      </div>

      {/* ═════ 报名本期 CTA（动态指向 current）═════ */}
      {(() => {
        const current = window.DCT_DATA?.getCurrent?.();
        if (!current || current.id === issue.id) return null;
        return (
          <div style={{ padding: '0 22px 34px' }}>
            <div onClick={() => go && go('landing')} style={{
              background: `linear-gradient(135deg, ${T.navy} 0%, ${T.navyDk} 100%)`, padding: '16px 18px', borderRadius: 6,
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              boxShadow: '0 10px 22px rgba(15,40,85,0.35)', position: 'relative', overflow: 'hidden', cursor: 'pointer',
            }}>
              <div style={{ position: 'absolute', right: -30, top: -30, width: 130, height: 130, borderRadius: 65, background: `radial-gradient(circle, ${T.ember}88 0%, transparent 70%)` }} />
              <div style={{ position: 'relative' }}>
                <div className="mono" style={{ fontSize: 9.5, color: T.emberHi, letterSpacing: 2 }}>报名本期 · JOIN US</div>
                <div style={{ fontFamily: T.serif, fontSize: 16.5, fontWeight: 800, marginTop: 4 }}>报名 DCT 本期沙龙</div>
                <div style={{ fontFamily: T.serif, fontStyle: 'italic', fontSize: 10.5, opacity: 0.85, marginTop: 3 }}>名额有限 · 点此进入本期报名</div>
              </div>
              <div style={{
                width: 38, height: 38, borderRadius: 19, background: T.emberHi, color: T.navyDk,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, fontWeight: 700, flexShrink: 0, position: 'relative',
              }}>→</div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

Object.assign(window, { Vol03Detail });
