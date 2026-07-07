// Screen — Vol.04 Review · 毕业特辑「毕业」拍卖会（绿 × 牛皮纸 · 夏日）
// 沿用 vol04 landing 的绿·暑期特辑视觉。数据驱动：issue.recap（variant: 'vol04-auction'）。

function Vol04AuctionDetail({ go, issue }) {
  const r = issue.recap;
  const C = {
    bg: '#f4ecd6', card: '#fffdf4',
    ink: '#2c451c', green: '#4f7d33', greenDeep: '#3a5b20',
    text: '#48542f', sub: '#5c6a3e', faint: '#8a8460',
    gold: '#c79e1c', goldHi: '#edc233',
    seal: '#b8413a',
    kraftLine: '#dcc79a',
    serif: '"Noto Serif SC","STSong",serif',
    sans: '"Noto Sans SC",-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',
    mono: '"JetBrains Mono",ui-monospace,monospace',
  };

  const Label = ({ children, color = C.green, center }) => (
    <div className="mono" style={{
      fontSize: 10, color, letterSpacing: 4, marginBottom: 14,
      fontFamily: C.mono, textAlign: center ? 'center' : 'left',
    }}>{children}</div>
  );

  // 全幅图（原比例）+ 牛皮纸相框 + 图注
  const Plate = ({ src, caption, pad = '22px 22px 0' }) => (
    <div style={{ padding: pad }}>
      <div style={{
        background: C.card, padding: 8, borderRadius: 6,
        border: `1px solid ${C.kraftLine}`, boxShadow: '0 14px 30px rgba(120,95,40,0.16)',
      }}>
        <div style={{ borderRadius: 3, overflow: 'hidden' }}>
          <img src={src} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
      </div>
      {caption && (
        <div style={{
          fontFamily: C.serif, fontStyle: 'italic', fontSize: 11, color: C.faint,
          marginTop: 10, textAlign: 'center', letterSpacing: 0.5,
        }}>{caption}</div>
      )}
    </div>
  );

  const head = { fontFamily: C.serif, color: C.ink };
  const body = { fontSize: 13.5, color: C.sub, lineHeight: 2, textWrap: 'pretty' };

  // 高亮笔触（黄色荧光 · 与 vol04 landing 一致）
  const Mark = ({ children }) => (
    <span style={{
      background: 'rgba(237,194,51,0.55)', color: C.ink,
      padding: '0 4px', borderRadius: 4, fontWeight: 700,
    }}>{children}</span>
  );

  // 正文里把 hl 词高亮
  const HlText = ({ text, hl }) => {
    if (!hl || !text.includes(hl)) return <>{text}</>;
    const i = text.indexOf(hl);
    return (
      <>{text.slice(0, i)}<Mark>{hl}</Mark>{text.slice(i + hl.length)}</>
    );
  };

  return (
    <div style={{
      background: `linear-gradient(178deg, #f3e7c6 0%, ${C.bg} 26%, ${C.bg} 100%)`,
      minHeight: '100%', position: 'relative', fontFamily: C.sans, color: C.ink,
    }}>
      <WxHeader title={`回顾 · VOL.0${issue.number}`} />

      {/* ═════ HERO · 合影 ═════ */}
      <div style={{ padding: '14px 18px 0' }}>
        <div style={{
          background: C.card, padding: 10, borderRadius: 8,
          border: `1px solid ${C.kraftLine}`, boxShadow: '0 18px 40px rgba(120,95,40,0.2)',
          position: 'relative',
        }}>
          <div style={{ borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
            <img src={r.heroImg} alt={issue.title} style={{ width: '100%', display: 'block' }} />
            <div style={{
              position: 'absolute', top: 10, left: 10,
              padding: '5px 12px', background: C.greenDeep, color: '#fffdf4',
              fontFamily: C.mono, fontSize: 9.5, letterSpacing: 2, borderRadius: 3,
              boxShadow: '0 3px 8px rgba(58,91,32,0.4)',
            }}>{r.heroBadge}</div>
            <div style={{
              position: 'absolute', top: 10, right: 10,
              padding: '5px 10px', background: 'rgba(255,253,244,0.92)', color: C.greenDeep,
              fontFamily: C.mono, fontSize: 9.5, letterSpacing: 2, borderRadius: 3,
            }}>VOL.04 · {issue.date}</div>
          </div>
          {/* 落款条 */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '10px 4px 2px',
          }}>
            <span style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 10.5, color: C.faint }}>{r.heroCaption}</span>
            <span className="mono" style={{ fontSize: 9, letterSpacing: 2, color: C.gold }}>DCT · ARCHIVE</span>
          </div>
        </div>
      </div>

      {/* ═════ 引子 ═════ */}
      <div style={{ padding: '30px 26px 0', textAlign: 'center' }}>
        <div style={{ ...head, fontSize: 25, fontWeight: 900, lineHeight: 1.5, letterSpacing: 0.5 }}>
          {r.heroTitle[0]}<br />
          <span style={{
            display: 'inline-block', background: C.goldHi, color: C.ink,
            padding: '0 10px', borderRadius: 6, transform: 'rotate(-1deg)',
            boxShadow: '0 4px 12px rgba(199,158,28,0.35)',
          }}>{r.heroTitleHl}</span>
        </div>
        <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 12.5, color: C.faint, marginTop: 14, lineHeight: 1.7 }}>{r.heroSub}</div>
        <div style={{ margin: '22px auto 0', width: 40, height: 1.5, background: C.kraftLine }} />
      </div>

      {/* ═════ § 00 · 开拍之前 ═════ */}
      <div style={{ padding: '30px 26px 0' }}>
        <Label>{r.intro.kicker}</Label>
        <div style={{ ...body }}>{r.intro.body}</div>
      </div>

      {/* ═════ § 01 · 拍品名录 ═════ */}
      <div style={{ padding: '36px 26px 0' }}>
        <Label>{r.lots.kicker}</Label>
        <div style={{ ...head, fontSize: 21, fontWeight: 800, lineHeight: 1.5, letterSpacing: 0.5, textWrap: 'pretty' }}>{r.lots.title}</div>
      </div>
      <div style={{ padding: '18px 22px 0' }}>
        <div style={{
          background: C.card, borderRadius: 8, border: `1px solid ${C.kraftLine}`,
          boxShadow: '0 12px 28px rgba(120,95,40,0.12)', overflow: 'hidden',
        }}>
          {r.lots.items.map((lot, i) => (
            <div key={i} style={{
              display: 'flex', gap: 14, padding: '16px 18px',
              borderTop: i === 0 ? 'none' : `1px dashed ${C.kraftLine}`,
              alignItems: 'flex-start',
            }}>
              <div style={{
                flexShrink: 0, fontFamily: C.mono, fontSize: 10, letterSpacing: 1,
                color: '#fffdf4', background: C.green, padding: '3px 8px', borderRadius: 3,
                transform: 'rotate(-2deg)', marginTop: 3,
                boxShadow: '0 2px 6px rgba(79,125,51,0.3)',
              }}>{lot.no}</div>
              <div style={{ fontSize: 13, color: C.text, lineHeight: 1.95, textWrap: 'pretty', fontFamily: C.serif }}>
                <HlText text={lot.body} hl={lot.hl} />
              </div>
            </div>
          ))}
          <div style={{
            padding: '12px 18px 14px', borderTop: `1px dashed ${C.kraftLine}`,
            textAlign: 'center', fontFamily: C.serif, fontStyle: 'italic',
            fontSize: 11.5, color: C.faint, letterSpacing: 1,
          }}>·&nbsp;&nbsp;·&nbsp;&nbsp;·&nbsp;&nbsp;{r.lots.tail}&nbsp;&nbsp;·&nbsp;&nbsp;·&nbsp;&nbsp;·</div>
        </div>
      </div>
      <Plate src={r.speakersImg} caption={r.speakersCaption} />

      {/* ═════ LIVE ·《再见》 ═════ */}
      <div style={{ padding: '38px 26px 0' }}>
        <Label color={C.gold}>{r.music.kicker}</Label>
        <div style={{ ...head, fontSize: 21, fontWeight: 800, lineHeight: 1.5, letterSpacing: 0.5 }}>{r.music.title}</div>
      </div>
      <Plate src={r.music.img} caption={r.music.caption} pad="16px 22px 0" />

      {/* ═════ § 02 · 刻舟求剑 · 新解 ═════ */}
      <div style={{ padding: '40px 26px 0' }}>
        <Label>{r.parable.kicker}</Label>
        <div style={{ ...body }}>{r.parable.lead}</div>
      </div>
      <div style={{ padding: '20px 26px 0', textAlign: 'center' }}>
        <div style={{ fontFamily: C.serif, fontSize: 96, color: C.gold, opacity: 0.32, lineHeight: 0.4, height: 36, userSelect: 'none' }}>“</div>
        <div style={{
          fontFamily: C.serif, fontSize: 20, fontWeight: 800, color: C.ink,
          lineHeight: 1.95, letterSpacing: 0.6, whiteSpace: 'pre-line',
        }}>{r.parable.quote}</div>
        <div style={{ margin: '20px auto 0', width: 58, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
        <div style={{ ...head, fontSize: 15.5, fontWeight: 700, lineHeight: 1.9, marginTop: 18, textWrap: 'pretty', padding: '0 4px' }}>
          告别发生在<Mark>每一天重复的循环</Mark>里，<br />发生在相似日子之间<Mark>细小的差异</Mark>里。
        </div>
      </div>

      {/* ═════ § 03 · 我们学到的 ═════ */}
      <div style={{ padding: '42px 22px 0' }}>
        <div style={{
          background: `linear-gradient(150deg, #efe4c4 0%, #e7d7ad 100%)`,
          borderRadius: 10, border: `1px solid ${C.kraftLine}`,
          padding: '26px 24px 24px', position: 'relative', overflow: 'hidden',
          boxShadow: '0 12px 28px rgba(120,95,40,0.14)',
        }}>
          <div style={{ position: 'absolute', right: -30, top: -30, width: 130, height: 130, borderRadius: 65, background: 'radial-gradient(circle, rgba(237,194,51,0.4), transparent 70%)' }} />
          <Label>{r.accept.kicker}</Label>
          <div style={{ ...head, fontSize: 19, fontWeight: 800, lineHeight: 2, letterSpacing: 0.5, position: 'relative' }}>
            {r.accept.lines.map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}
          </div>
          <div style={{
            marginTop: 14, paddingTop: 14, borderTop: `0.5px solid ${C.kraftLine}`,
            fontFamily: C.serif, fontSize: 15, fontWeight: 700, color: C.greenDeep,
            lineHeight: 1.9, letterSpacing: 0.4, textWrap: 'pretty', position: 'relative',
          }}>{r.accept.hl}</div>
        </div>
      </div>
      <Plate src={r.venueImg} caption={r.venueCaption} />

      {/* ═════ 现场留痕 ═════ */}
      <div style={{ padding: '36px 22px 0' }}>
        <Label color={C.gold} center>{r.gallery.kicker}</Label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {r.gallery.items.map((it, i) => (
            <div key={i}>
              <div style={{
                background: C.card, padding: 8, borderRadius: 6,
                border: `1px solid ${C.kraftLine}`, boxShadow: '0 10px 24px rgba(120,95,40,0.14)',
              }}>
                <div style={{ borderRadius: 3, overflow: 'hidden' }}>
                  <img src={it.img} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              </div>
              <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 11, color: C.faint, marginTop: 8, textAlign: 'center', textWrap: 'pretty' }}>{it.cap}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═════ 收尾 · 准许毕业章 ═════ */}
      <div style={{ padding: '48px 26px 30px', textAlign: 'center' }}>
        {/* 圆形红章 */}
        <div style={{
          margin: '0 auto 26px', width: 132, height: 132, borderRadius: 66,
          border: `2.5px solid ${C.seal}`, color: C.seal,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          transform: 'rotate(-8deg)', boxShadow: 'inset 0 0 0 5px rgba(184,65,58,0.12)',
        }}>
          <div className="mono" style={{ fontSize: 8.5, letterSpacing: 2 }}>{r.closing.stamp.en}</div>
          <div style={{ fontFamily: C.serif, fontSize: 27, fontWeight: 900, letterSpacing: 3, margin: '4px 0' }}>{r.closing.stamp.zh}</div>
          <div className="mono" style={{ fontSize: 8, letterSpacing: 1.5 }}>{r.closing.stamp.meta}</div>
        </div>

        <div style={{ ...head, fontSize: 17, fontWeight: 700, lineHeight: 2, letterSpacing: 0.4, textWrap: 'pretty' }}>
          {r.closing.lead.map((l, i) => <React.Fragment key={i}>{i === 2 ? <>幸福而<span style={{ color: C.green }}>深刻</span>的夜晚。</> : l}<br /></React.Fragment>)}
        </div>

        <div style={{
          margin: '26px auto 0', maxWidth: 280, padding: '20px 22px',
          background: C.card, border: `1px solid ${C.kraftLine}`, borderRadius: 8,
          boxShadow: '0 12px 26px rgba(120,95,40,0.12)',
        }}>
          <div style={{ ...head, fontSize: 18, fontWeight: 800, lineHeight: 1.9, letterSpacing: 1 }}>
            {r.closing.mission.map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}
          </div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: 2.5, color: C.gold, marginTop: 10 }}>DCT · VOL.04 · GRADUATION</div>
        </div>

        <div style={{ fontFamily: C.serif, fontSize: 18, fontWeight: 800, color: C.green, marginTop: 28, letterSpacing: 1 }}>{r.closing.invite}</div>
        <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 10.5, color: C.faint, marginTop: 16, letterSpacing: 1 }}>{r.closing.signature}</div>
      </div>

      {/* ═════ 报名本期 CTA（通用 · 动态指向 current，不写死期号）═════ */}
      {(() => {
        const current = window.DCT_DATA?.getCurrent?.();
        if (!current || current.id === issue.id) return null;
        return (
          <div style={{ padding: '0 22px 36px' }}>
            <div onClick={() => go && go('landing')} style={{
              background: `linear-gradient(135deg, #5f9140 0%, #3f6b25 100%)`,
              padding: '16px 18px', borderRadius: 10,
              color: '#fffdf4', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              boxShadow: '0 12px 26px rgba(63,107,37,0.34)', position: 'relative', overflow: 'hidden', cursor: 'pointer',
            }}>
              <div style={{ position: 'absolute', right: -30, top: -30, width: 130, height: 130, borderRadius: 65, background: 'radial-gradient(circle, rgba(237,194,51,0.4), transparent 70%)' }} />
              <div style={{ position: 'relative' }}>
                <div className="mono" style={{ fontSize: 9.5, color: C.goldHi, letterSpacing: 2 }}>报名本期 · JOIN US</div>
                <div style={{ fontFamily: C.serif, fontSize: 16.5, fontWeight: 800, marginTop: 4 }}>报名 DCT 本期沙龙</div>
                <div style={{ fontFamily: C.serif, fontStyle: 'italic', fontSize: 10.5, opacity: 0.85, marginTop: 3 }}>名额有限 · 点此进入本期报名</div>
              </div>
              <div style={{
                width: 38, height: 38, borderRadius: 19, background: C.goldHi, color: C.greenDeep,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 17, fontWeight: 700, flexShrink: 0, position: 'relative',
              }}>→</div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

Object.assign(window, { Vol04AuctionDetail });
