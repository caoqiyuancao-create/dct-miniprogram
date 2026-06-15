// Screen — Vol.03 Review · 影院黑（cinematic dark）
// 用户选定方向：近黑底 + 金光 + 大引号，沉浸夜读。沿用 issue.recap 数据。

function Vol03DetailCinema({ go, issue }) {
  const r = issue.recap;
  const C = {
    void: '#080b15', panel: '#121a30', panelHi: '#1a2540', line: 'rgba(255,255,255,0.10)',
    ink: '#eef2fb', sub: '#aebbd6', faint: '#7e8db0',
    gold: '#d3a25e', goldHi: '#e8b97a', ember: '#cf7048', emberHi: '#e69a6e',
    serif: '"Noto Serif SC","STSong",serif',
    sans: '"Noto Sans SC",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',
    mono: '"JetBrains Mono",ui-monospace,monospace',
  };

  const Label = ({ children, color = C.gold }) => (
    <div className="mono" style={{ fontSize: 10, color, letterSpacing: 4, marginBottom: 16, fontFamily: C.mono }}>{children}</div>
  );

  // 全幅图（原比例·不裁主体）+ 可选底部暗角 + 图注
  const Plate = ({ src, caption, scrim = true, pad = '22px 22px 0' }) => (
    <div style={{ padding: pad }}>
      <div style={{ position: 'relative', borderRadius: 5, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,0.5)' }}>
        <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
        {scrim && <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 60px rgba(5,8,16,0.6)' }} />}
      </div>
      {caption && <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 11, color: C.faint, marginTop: 10, textAlign: 'center', letterSpacing: 0.5 }}>{caption}</div>}
    </div>
  );

  // 电影感大金句
  const BigQuote = ({ text, accent = C.gold }) => (
    <div style={{ padding: '46px 26px 8px', textAlign: 'center', position: 'relative' }}>
      <div style={{ fontFamily: C.serif, fontSize: 120, color: accent, opacity: 0.16, lineHeight: 0.4, height: 46, userSelect: 'none' }}>“</div>
      <div style={{
        fontFamily: C.serif, fontStyle: 'italic', fontSize: 20.5, fontWeight: 600, color: C.ink,
        lineHeight: 2, letterSpacing: 0.6, whiteSpace: 'pre-line', textShadow: `0 0 34px ${accent}33`,
      }}>{text}</div>
      <div style={{ margin: '24px auto 0', width: 58, height: 2, background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
      <div className="mono" style={{ fontSize: 9.5, color: C.faint, letterSpacing: 3, marginTop: 12 }}>VOL.0{issue.number} · 现场金句</div>
    </div>
  );

  const head = { fontFamily: C.serif, color: C.ink };
  const body = { fontSize: 13.5, color: C.sub, lineHeight: 2, textWrap: 'pretty' };

  return (
    <div style={{
      background: C.void, minHeight: '100%', position: 'relative', fontFamily: C.sans, color: C.ink,
      backgroundImage: 'radial-gradient(120% 60% at 50% -5%, #16203c 0%, #0c1124 45%, #080b15 100%)',
    }}>
      <WxHeader title={`回顾 · VOL.0${issue.number}`} dark transparent />

      {/* ═════ HERO · 暗场题图 ═════ */}
      <div style={{ position: 'relative', overflow: 'hidden', background: '#060912' }}>
        <img src={r.heroImg} alt={issue.title} style={{ width: '100%', display: 'block', opacity: 0.96 }} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 90px rgba(4,6,14,0.85)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 130, background: 'linear-gradient(180deg, rgba(4,6,14,0.85) 0%, transparent 100%)', pointerEvents: 'none' }} />
        <div style={{
          position: 'absolute', top: 56, left: 22, right: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: C.mono, fontSize: 10, color: C.goldHi, letterSpacing: 3,
        }}>
          <span>DCT · VOL.0{issue.number} · 回顾</span>
          <span style={{ opacity: 0.85 }}>{issue.date}</span>
        </div>
        <div style={{
          position: 'absolute', top: 92, left: 22, display: 'inline-flex', alignItems: 'center', gap: 7,
          padding: '5px 12px', background: C.gold, color: '#1a1206', fontFamily: C.mono, fontSize: 9.5, letterSpacing: 2, borderRadius: 2,
        }}>{r.heroBadge}</div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: `linear-gradient(180deg, transparent, ${C.void})`, pointerEvents: 'none' }} />
      </div>

      {/* ═════ 引子 ═════ */}
      <div style={{ padding: '20px 26px 0', textAlign: 'center' }}>
        <div style={{ ...head, fontSize: 22, fontWeight: 800, lineHeight: 1.5, letterSpacing: 0.5 }}>
          {r.heroTitle[0]}{r.heroTitle[1]}<span style={{ color: C.goldHi }}>{r.heroTitleHl}</span>
        </div>
        <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 12.5, color: C.faint, marginTop: 12, lineHeight: 1.7 }}>{r.heroSub}</div>
        <div style={{ margin: '22px auto 0', width: 40, height: 1, background: C.line }} />
      </div>

      {/* ═════ § 00 · 搬出客厅 ═════ */}
      <div style={{ padding: '34px 26px 0' }}>
        <Label>{r.venue.kicker}</Label>
        <div style={{ ...head, fontSize: 24, fontWeight: 800, lineHeight: 1.42, letterSpacing: 0.5 }}>{r.venue.title[0]}<br />{r.venue.title[1]}</div>
        <div style={{ ...body, marginTop: 16 }}>{r.venue.body}</div>
        <div style={{ marginTop: 16, padding: '13px 16px', background: C.panel, borderRadius: 5, borderLeft: `2px solid ${C.gold}`, fontSize: 13, color: C.ink, fontWeight: 500, lineHeight: 1.8 }}>{r.venue.thanks}</div>
      </div>
      <Plate src={r.venue.img} caption={r.venue.caption} />

      {/* ═════ SPEAKER · 整图 ═════ */}
      <div style={{ padding: '34px 22px 0' }}>
        <div style={{ background: C.panel, borderRadius: 6, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', border: `1px solid ${C.line}` }}>
          <div style={{ position: 'relative' }}>
            <img src={r.spk.img} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 70px rgba(8,11,21,0.7)' }} />
          </div>
          <div style={{ padding: '18px 20px 22px' }}>
            <div className="mono" style={{ fontSize: 9.5, letterSpacing: 3, color: C.goldHi }}>{r.spk.kicker}</div>
            <div style={{ ...head, fontSize: 22, fontWeight: 800, marginTop: 5, letterSpacing: 1 }}>
              {r.spk.name}<span style={{ fontSize: 12, fontWeight: 400, color: C.faint, marginLeft: 10 }}>{r.spk.role}</span>
            </div>
            <div style={{ ...head, fontSize: 16.5, fontWeight: 700, lineHeight: 1.7, marginTop: 14, textWrap: 'pretty' }}>{r.spk.lead}</div>
            <div style={{ ...body, fontSize: 12.5, marginTop: 12 }}>{r.spk.body}</div>
          </div>
        </div>
      </div>

      {/* ═════ § 01 · 回到现场 ═════ */}
      <div style={{ padding: '38px 26px 0' }}>
        <Label>{r.s1.kicker}</Label>
        <div style={{ ...head, fontSize: 23, fontWeight: 800, lineHeight: 1.45, letterSpacing: 0.5 }}>
          {r.s1.title[0]}<br />{r.s1.title[1]}<span style={{ color: C.goldHi, borderBottom: `2px solid ${C.gold}66` }}>{r.s1.titleHl}</span>
        </div>
        <div style={{ ...body, marginTop: 14 }}>{r.s1.body}</div>
      </div>

      {/* ═════ 金句 1 + slide ═════ */}
      <BigQuote text={r.quote1} accent={C.gold} />
      <Plate src={r.slideImg} caption="当晚现场 · 三块屏，三段追问" pad="20px 22px 0" />

      {/* ═════ § 02 · 凝视是双向的 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Label color={C.emberHi}>{r.s2.kicker}</Label>
        <div style={{ ...body }}>{r.s2.body1}</div>
        <div style={{ ...body, marginTop: 12 }}>{r.s2.body2}</div>
        <div style={{ ...head, fontSize: 18, fontWeight: 700, lineHeight: 1.8, marginTop: 18, letterSpacing: 0.4, textWrap: 'pretty' }}>{r.s2.hl}</div>
        {/* 扎心 aside · 暗夜发光便签 */}
        <div style={{
          marginTop: 22, marginLeft: 'auto', maxWidth: 268, padding: '13px 16px', position: 'relative',
          transform: 'rotate(-1.2deg)', background: 'rgba(207,112,72,0.12)', border: `1px dashed ${C.ember}`, borderRadius: 4,
          boxShadow: `0 0 24px rgba(207,112,72,0.18)`,
        }}>
          <div style={{ fontFamily: C.serif, fontSize: 13.5, color: C.emberHi, fontWeight: 600, lineHeight: 1.7, fontStyle: 'italic', textWrap: 'pretty' }}>{r.s2.aside}</div>
        </div>
      </div>

      {/* ═════ § 03 · 第三者的目光 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Label>{r.s3.kicker}</Label>
        <div style={{ ...body }}>{r.s3.body}</div>
        <div style={{ marginTop: 16, paddingLeft: 16, borderLeft: `2px solid ${C.gold}`, ...head, fontSize: 16, fontWeight: 700, lineHeight: 1.8, letterSpacing: 0.4, textWrap: 'pretty' }}>{r.s3.hl}</div>
      </div>

      {/* ═════ 诗 · 暗夜诗卡 ═════ */}
      <div style={{ padding: '30px 22px 0' }}>
        <div style={{ background: C.panel, border: `1px solid ${C.gold}44`, borderRadius: 6, padding: '30px 24px 26px', textAlign: 'center', boxShadow: '0 16px 36px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -26, top: -26, width: 130, height: 130, borderRadius: 65, background: `radial-gradient(circle, ${C.gold}22, transparent 70%)` }} />
          <div className="mono" style={{ fontSize: 9.5, color: C.goldHi, letterSpacing: 3, marginBottom: 10, position: 'relative' }}>A POEM ON THE SCREEN</div>
          <div style={{ fontFamily: C.serif, fontSize: 58, color: `${C.gold}44`, lineHeight: 0.4, height: 22, position: 'relative' }}>“</div>
          <div style={{ fontFamily: C.serif, fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.85, letterSpacing: 0.5, position: 'relative' }}>{r.poem.lines[0]}<br />{r.poem.lines[1]}</div>
          <div style={{ fontFamily: C.serif, fontSize: 16, fontWeight: 700, marginTop: 14, color: C.emberHi, letterSpacing: 1, position: 'relative' }}>——{r.poem.tail}</div>
          <div style={{ marginTop: 20, paddingTop: 14, borderTop: `0.5px solid ${C.line}`, position: 'relative' }}>
            <span style={{ fontFamily: C.serif, fontSize: 12.5, fontWeight: 700, color: C.sub }}>{r.poem.title}</span>
            <span className="mono" style={{ fontSize: 10, fontWeight: 400, color: C.faint, marginLeft: 8, fontStyle: 'italic' }}>{r.poem.orig}</span>
          </div>
        </div>
      </div>

      {/* ═════ § 04 · 渐行渐远 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Label color={C.emberHi}>{r.s4.kicker}</Label>
        <div style={{ ...head, fontSize: 18, fontWeight: 700, lineHeight: 1.8, letterSpacing: 0.4, textWrap: 'pretty' }}>{r.s4.body}</div>
        <div style={{ ...body, fontSize: 12.5, marginTop: 16 }}>{r.s4.note}</div>
      </div>

      {/* ═════ 金句 2 ═════ */}
      <BigQuote text={r.quote2} accent={C.emberHi} />

      {/* ═════ § 05 · 现场的人 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Label>{r.people.kicker}</Label>
        <div style={{ ...head, fontSize: 20, fontWeight: 800, lineHeight: 1.5, letterSpacing: 0.4, textWrap: 'pretty' }}>{r.people.title}</div>
        <div style={{ ...body, fontSize: 13, marginTop: 14 }}>{r.people.body}</div>
      </div>
      <div style={{ padding: '18px 22px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {r.people.imgs.map((src, i) => (
            <div key={i} style={{ position: 'relative', borderRadius: 5, overflow: 'hidden', boxShadow: '0 12px 28px rgba(0,0,0,0.45)' }}>
              <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 50px rgba(8,11,21,0.55)' }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, paddingLeft: 16, borderLeft: `2px solid ${C.gold}`, ...head, fontSize: 15.5, fontWeight: 700, lineHeight: 1.8, letterSpacing: 0.3, textWrap: 'pretty' }}>{r.people.hl}</div>
      </div>

      {/* ═════ 现场留痕 ═════ */}
      <div style={{ padding: '36px 22px 0' }}>
        <div className="mono" style={{ fontSize: 10, color: C.gold, letterSpacing: 4, marginBottom: 14, textAlign: 'center' }}>{r.gallery.kicker}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {r.gallery.items.map((it, i) => (
            <div key={i}>
              <div style={{ position: 'relative', borderRadius: 5, overflow: 'hidden', boxShadow: '0 10px 24px rgba(0,0,0,0.45)' }}>
                <img src={it.img} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 50px rgba(8,11,21,0.5)' }} />
              </div>
              <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 11, color: C.faint, marginTop: 8, textAlign: 'center', textWrap: 'pretty' }}>{it.cap}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═════ 收尾 ═════ */}
      <div style={{ padding: '46px 26px 26px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 22 }}>
          {[0, 1, 2].map(i => (
            <svg key={i} width="11" height="11" viewBox="0 0 24 24" style={{ opacity: 0.8 }}><path d="M12 1 L14 9 L22 9.5 L15.5 14 L18 22 L12 17.3 L6 22 L8.5 14 L2 9.5 L10 9 Z" fill={C.gold} /></svg>
          ))}
        </div>
        <div style={{ ...head, fontSize: 16, fontWeight: 700, lineHeight: 2, letterSpacing: 0.3, textWrap: 'pretty' }}>
          {r.closing.lead.map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}
        </div>
        <div style={{ margin: '30px auto 0', maxWidth: 300, padding: '24px 22px', background: C.panel, border: `1px solid ${C.gold}33`, borderRadius: 6, boxShadow: '0 16px 34px rgba(0,0,0,0.5)' }}>
          <div style={{ ...head, fontSize: 16.5, fontWeight: 700, lineHeight: 2, letterSpacing: 0.5 }}>
            {r.closing.mission.map((l, i) => (
              <React.Fragment key={i}>
                {l.includes('胡思乱想') ? <>也让我们一起，<span style={{ color: C.goldHi }}>认真地胡思乱想</span>。</> : l}<br />
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ fontFamily: C.serif, fontSize: 19, fontWeight: 800, color: C.goldHi, marginTop: 26, letterSpacing: 1 }}>{r.closing.invite}</div>
        <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 10.5, color: C.faint, marginTop: 18, letterSpacing: 1 }}>{r.closing.signature}</div>
      </div>

      {/* ═════ 报名本期 CTA（通用·动态指向 current）═════ */}
      {(() => {
        const current = window.DCT_DATA?.getCurrent?.();
        if (!current || current.id === issue.id) return null;
        return (
          <div style={{ padding: '0 22px 34px' }}>
            <div onClick={() => go && go('landing')} style={{
              background: 'linear-gradient(135deg, #16203c 0%, #0c1326 100%)', padding: '16px 18px', borderRadius: 6,
              border: `1px solid ${C.gold}44`, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              boxShadow: '0 12px 26px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden', cursor: 'pointer',
            }}>
              <div style={{ position: 'absolute', right: -30, top: -30, width: 130, height: 130, borderRadius: 65, background: `radial-gradient(circle, ${C.gold}33, transparent 70%)` }} />
              <div style={{ position: 'relative' }}>
                <div className="mono" style={{ fontSize: 9.5, color: C.goldHi, letterSpacing: 2 }}>报名本期 · JOIN US</div>
                <div style={{ ...head, fontSize: 16.5, fontWeight: 800, marginTop: 4 }}>报名 DCT 本期沙龙</div>
                <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 10.5, color: C.sub, marginTop: 3 }}>名额有限 · 点此进入本期报名</div>
              </div>
              <div style={{ width: 38, height: 38, borderRadius: 19, background: C.gold, color: '#1a1206', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, fontWeight: 700, flexShrink: 0, position: 'relative' }}>→</div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

Object.assign(window, { Vol03DetailCinema });
