'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export default function BonusPage() {
  return (
    <div style={{ paddingTop: '64px' }}>
      <section
        style={{
          minHeight: 'calc(100vh - 64px)',
          padding: '4rem 2rem 6rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Atmospheric background */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(245,208,112,0.03) 0%, transparent 40%),
              radial-gradient(ellipse at 30% 30%, rgba(201, 168, 76, 0.04) 0%, transparent 55%),
              radial-gradient(ellipse at 70% 80%, rgba(42,24,16,0.2) 0%, transparent 50%)
            `,
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative' }}>
          {/* Header */}
          <ScrollReveal animation="fade-in" duration={0.6}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              {/* Eyebrow */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem',
                }}
              >
                <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, transparent, #b8944a55)' }} />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.6875rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#b8944a',
                    opacity: 0.8,
                  }}
                >
                  Exclusive Bonus Scene
                </span>
                <div style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg, #b8944a55, transparent)' }} />
              </div>

              <h1
                style={{
                  fontFamily: "'Cormorant Garant', serif",
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  fontWeight: 300,
                  letterSpacing: '0.03em',
                  color: '#f0ebe0',
                  lineHeight: 1.1,
                  marginBottom: '1rem',
                }}
              >
                The Gala, From the
                <br />
                <span className="gold-foil">Other Side.</span>
              </h1>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.9375rem',
                  color: '#8a7d70',
                  lineHeight: 1.7,
                  maxWidth: '520px',
                  margin: '0 auto',
                }}
              >
                A bonus scene from <em>The Architect of Ruin</em> (The Ash Series, Book 1) by Ira Soul.
                This scene takes place the night of the Dark Gala in Chapter 9. It has never been published anywhere else.
              </p>
            </div>
          </ScrollReveal>

          {/* Content card */}
          <ScrollReveal animation="fade-up" delay={0.2} duration={0.8}>
            <div
              style={{
                background: `
                  radial-gradient(ellipse at 30% 20%, rgba(30,20,16,0.95) 0%, transparent 80%),
                  radial-gradient(ellipse at 70% 80%, rgba(26,18,14,0.9) 0%, transparent 80%),
                  #1a1410
                `,
                border: '1px solid #3d261c55',
                boxShadow: `
                  inset 0 1px 0 rgba(201,168,76,0.06),
                  0 8px 32px rgba(0,0,0,0.5)
                `,
                padding: 'clamp(2rem, 5vw, 3.5rem)',
              }}
            >
              {/* Scene content */}
              <div
                style={{
                  fontFamily: "'Cormorant Garant', serif",
                  fontSize: 'clamp(1.0625rem, 2.5vw, 1.1875rem)',
                  color: '#d4c8a8',
                  lineHeight: 1.9,
                }}
              >
                <p style={{ marginBottom: '1.5rem' }}>The tailor had come at six.</p>

                <p style={{ marginBottom: '1.5rem' }}>Elias stood in his dressing room with his arms slightly raised while the man pinned the final adjustment on the left shoulder. The jacket was charcoal wool, cut narrow through the body, and the tailor kept pulling the fabric at the hip to check the drape. Elias let him work. There were worse ways to spend twenty minutes than standing still and thinking about load distribution.</p>

                <p style={{ marginBottom: '1.5rem' }}>The gala started at nine. Three hours. He didn&apos;t need three hours to dress. He needed three hours to decide what he was going to do when Clara Thorne walked into a room full of people who knew exactly what he was.</p>

                <p style={{ marginBottom: '1.5rem' }}>He&apos;d invited her five days ago. Not asked. Told. &ldquo;The Sterling Gala on Friday. Wear something that photographs.&rdquo; She&apos;d looked at him with that flat expression she used when she was deciding whether to argue, and then she&apos;d said, &ldquo;I don&apos;t own anything that photographs,&rdquo; and he&apos;d had a dress sent to her office the next morning. Black. Simple. Expensive enough that she&apos;d know what it cost and cheap enough that she couldn&apos;t call it a bribe with a straight face.</p>

                <p style={{ marginBottom: '1.5rem' }}>She hadn&apos;t thanked him. She hadn&apos;t returned it. Both of those facts told him more than a conversation would have.</p>

                <p style={{ marginBottom: '1.5rem' }}>The tailor finished and left. Elias stood alone in the dressing room, looking at the mirror, and thought about what he was building.</p>

                <p style={{ marginBottom: '1.5rem' }}>He&apos;d destroyed Thorne &amp; Associates in eighteen months. Three major contracts redirected through shell companies. The Sterling residential bid pulled and overpaid by forty percent just to make sure she lost it. Her junior designer had quit in October. Her last client had been advised, through channels, to consolidate with a larger firm. Every pressure point identified, every lever pulled in sequence, every load applied at the exact interval required to ensure structural failure without visible cause.</p>

                <p style={{ marginBottom: '1.5rem' }}>And then she&apos;d walked into his office looking for work, and he&apos;d offered her the liaison position, and she&apos;d taken it, and for three weeks he&apos;d watched her move through his building with her low bun and her dark blazer and her father&apos;s stubbornness in her spine, and now he was sending her dresses.</p>

                <p style={{ marginBottom: '1.5rem' }}>He put on the jacket. He rolled the sleeves to the elbows because that was what he did, because his father had always rolled his sleeves, because some habits were inherited like bone structure and there was no point fighting them.</p>

                <p style={{ marginBottom: '1.5rem' }}>He looked at his watch. Two hours and forty-one minutes.</p>

                {/* Scene break */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', margin: '2.5rem 0' }}>
                  <div style={{ width: '40px', height: '1px', background: '#3d261c' }} />
                  <div style={{ width: '6px', height: '6px', background: '#b8944a33', transform: 'rotate(45deg)' }} />
                  <div style={{ width: '40px', height: '1px', background: '#3d261c' }} />
                </div>

                <p style={{ marginBottom: '1.5rem' }}>The venue was a converted shipping warehouse on the east side of the harbour. The architect who&apos;d done the conversion had preserved the steel trusses overhead, which was the right decision, and had clad the interior walls in white plaster, which was the wrong one. The trusses needed dark surfaces to read properly. Against white, they looked decorative instead of structural. Elias noticed this and filed it in the part of his brain that catalogued other people&apos;s mistakes.</p>

                <p style={{ marginBottom: '1.5rem' }}>He arrived at eight forty-five, early enough to watch the room fill. He stood near the bar with a glass of water and no expression and spoke to the people who approached him. Julian Sterling&apos;s chief of staff. A city councillor who wanted to discuss the Tower&apos;s environmental assessment. The editor of a trade magazine who wanted a quote about collaborative practice. Elias gave them what they needed in the fewest possible words and kept his attention on the entrance.</p>

                <p style={{ marginBottom: '1.5rem' }}>At nine twelve, she walked in.</p>

                <p style={{ marginBottom: '1.5rem' }}>The dress fit. That was the first thing. He&apos;d guessed her measurements from the way her blazer sat across her shoulders and the distance between her clavicle and the seam of her sleeve, and he&apos;d been right. Black, floor-length, a high neckline that left her collarbones visible and covered everything else. She&apos;d left her hair down. Loose past her shoulders. Dark brown, almost black under the overhead lights.</p>

                <p style={{ marginBottom: '1.5rem' }}>He hadn&apos;t seen her with her hair down before.</p>

                <p style={{ marginBottom: '1.5rem' }}>She paused inside the entrance and scanned the room the way she scanned building sites: systematically, left to right, noting exits and structural features before anything else. He watched her clock the steel trusses. He watched her register the white plaster walls and the slight frown that meant she&apos;d spotted the same design error he had. He catalogued that frown and stored it alongside the sixteen other expressions of hers he&apos;d filed over three weeks.</p>

                <p style={{ marginBottom: '1.5rem' }}>Someone touched his elbow. The city councillor again, asking about parking structures. Elias answered without turning his head.</p>

                <p style={{ marginBottom: '1.5rem' }}>Clara moved through the room. She didn&apos;t know anyone. That was by design. He hadn&apos;t introduced her to anyone at the firm socially, hadn&apos;t brought her into the wider circle. She was his liaison, his employee, and as far as anyone here was concerned, she was the daughter of a dead architect who&apos;d joined the firm that had replaced her father&apos;s.</p>

                <p style={{ marginBottom: '1.5rem' }}>Every person in this room had read that story. Some of them had drawn conclusions. He&apos;d let them.</p>

                <p style={{ marginBottom: '1.5rem' }}>She found the bar. Ordered something. Stood with one hand on the stem of the glass and the other at her side, and he thought about the way certain buildings looked when they were lit from only one direction. The shadow and the light falling at an angle that made every edge visible. She was lit from one direction tonight and every edge was visible.</p>

                <p style={{ marginBottom: '1.5rem' }}>He made her wait nine minutes. He counted them. Not cruelty. Precision. Nine minutes was long enough that she&apos;d feel the absence of a host, short enough that she wouldn&apos;t leave. He knew her tolerances. He&apos;d been calibrating them for weeks.</p>

                <p style={{ marginBottom: '1.5rem' }}>Then he crossed the room.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;Miss Thorne.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>She turned. The glass in her hand was wine, dark red, barely touched. She&apos;d been holding it for nine minutes without drinking.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;Mr. Vane.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>He stood closer than was professional. Not enough for anyone across the room to notice, but enough that she could smell the wool of his jacket and he could see the small muscle that tightened in her jaw when she was deciding how to respond.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;You wore it,&rdquo; he said.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;You didn&apos;t give me much choice.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;I gave you exactly two choices. Wear it or return it. You chose.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>She took a sip of the wine. &ldquo;Is that how tonight works? You&apos;ve already decided the choices, and I just pick from the options?&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;That&apos;s how every night works. For everyone. The question is whether you&apos;re honest about who drew up the options.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>She looked at him for a long moment. He held still. This was the part he&apos;d been thinking about for three hours: the moment she looked at him and decided whether to stay or turn away. He&apos;d calculated both outcomes. He had contingencies for each. He didn&apos;t know which one he wanted, and that was the problem.</p>

                <p style={{ marginBottom: '1.5rem' }}>He wanted her to stay for reasons that had nothing to do with the plan.</p>

                <p style={{ marginBottom: '1.5rem' }}>He wanted her to turn away so the plan could continue without the complication of the way her jaw muscle moved when she was thinking.</p>

                <p style={{ marginBottom: '1.5rem' }}>She stayed. She took another sip and said, &ldquo;Show me the room.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>He placed his hand on the small of her back. Low. Firm. Not a suggestion. A statement. She stiffened and then she didn&apos;t, and the two-second gap between stiffening and not was everything. He could feel her warmth through the fabric. He could feel the line of her spine under his palm.</p>

                <p style={{ marginBottom: '1.5rem' }}>They walked through the gala like that. His hand on her back. Her glass in her hand. The room watching.</p>

                <p style={{ marginBottom: '1.5rem' }}>He introduced her to everyone who mattered. Not by her job title. By her name and then a silence that let the other person fill in the blanks. Clara Thorne. Daughter of William Thorne. Working at Vane Associates now. With Elias Vane. <em>With</em> Elias Vane, at his side, in a dress he&apos;d chosen, with his hand on her back. The implications layered in the silence between each introduction.</p>

                <p style={{ marginBottom: '1.5rem' }}>Julian Sterling was watching from the far wall. Elias saw him and said nothing. Julian was meant to see this. Julian was meant to see Clara at Elias&apos;s side and understand what it meant: that Elias had taken the daughter of the man Julian had killed, and she was standing with him voluntarily, and that fact alone destroyed whatever leverage Julian thought he still held.</p>

                <p style={{ marginBottom: '1.5rem' }}>But that was the version of tonight that existed in the plan.</p>

                <p style={{ marginBottom: '1.5rem' }}>The version of tonight that existed in Elias&apos;s body was different. The version in his body was the warmth of her through the fabric, the way she leaned two degrees closer when she laughed at something the trade magazine editor said, the way she said &ldquo;the truss work is the only honest thing in this room&rdquo; to a structural engineer from the university and the engineer had blinked and then nodded because she was right.</p>

                <p style={{ marginBottom: '1.5rem' }}>She was right. That was the problem.</p>

                <p style={{ marginBottom: '1.5rem' }}>He watched her talk to a junior architect about remediation standards and saw the precise moment the junior architect stopped treating her as Elias&apos;s date and started treating her as a colleague. Something in the woman&apos;s posture shifted. Clara&apos;s voice changed too. Lower. More detailed. She started talking about pile depth tolerances and her hands moved the way her father&apos;s hands must have moved, describing load paths in the air, shaping invisible structures.</p>

                <p style={{ marginBottom: '1.5rem' }}>He stood two feet behind her and understood that he was in trouble.</p>

                <p style={{ marginBottom: '1.5rem' }}>Not the kind of trouble he&apos;d planned for. He had contingencies for exposure, for Julian&apos;s counter-moves, for the building authority investigation, for every structural and legal and financial risk in the plan. He did not have a contingency for the fact that the woman he&apos;d isolated and employed and dressed for a strategic purpose was standing in a room full of architects and holding her own, and he could not stop watching her hands.</p>

                {/* Scene break */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', margin: '2.5rem 0' }}>
                  <div style={{ width: '40px', height: '1px', background: '#3d261c' }} />
                  <div style={{ width: '6px', height: '6px', background: '#b8944a33', transform: 'rotate(45deg)' }} />
                  <div style={{ width: '40px', height: '1px', background: '#3d261c' }} />
                </div>

                <p style={{ marginBottom: '1.5rem' }}>They left at eleven forty.</p>

                <p style={{ marginBottom: '1.5rem' }}>The car was waiting on the harbour side. Marcus held the door. Elias let Clara in first and then sat on his side and said nothing. The car pulled away. The harbour lights slid past. She sat with her hands in her lap and her face turned to the window.</p>

                <p style={{ marginBottom: '1.5rem' }}>He wanted to ask her what she&apos;d thought. He didn&apos;t. Asking would have been a concession he wasn&apos;t prepared to make, because the honest answer to why he wanted to know had shifted sometime around ten thirty from <em>strategic intelligence</em> to <em>he actually wanted to know what she thought about the trusses</em>.</p>

                <p style={{ marginBottom: '1.5rem' }}>The car stopped at her building. A mid-century block in the east end. Efficient design, poor maintenance. He made a note to check the fire escape compliance.</p>

                <p style={{ marginBottom: '1.5rem' }}>She opened the door and then stopped.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;You did that on purpose,&rdquo; she said. &ldquo;Every introduction. Every silence. You were showing them something.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;Yes.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;What?&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>He looked at her. The car interior was dark. The streetlight through the window fell across her left shoulder and left the rest in shadow, and in that light she looked like a building that had been standing for a long time and had only just noticed it was tired.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;That you&apos;re with me,&rdquo; he said. &ldquo;And that it was your choice.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;Was it?&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>The question sat between them. He could feel it like a change in air pressure, the drop before weather. She was looking at him the way she&apos;d looked at the Glass Spires soil report: with the expression of someone who knew the data was incomplete and was deciding whether to dig deeper or walk away.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;You could have returned the dress,&rdquo; he said.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;That&apos;s not an answer.&rdquo;</p>

                <p style={{ marginBottom: '1.5rem' }}>She was right. It wasn&apos;t. The answer was that he&apos;d built a cage so elegant she&apos;d walked into it thinking it was a room, and now he was standing inside it with her, and the cage was starting to feel like a room to him too. That was the answer. He didn&apos;t say it.</p>

                <p style={{ marginBottom: '1.5rem' }}>&ldquo;Goodnight, Clara,&rdquo; he said.</p>

                <p style={{ marginBottom: '1.5rem' }}>She got out. The door closed. Marcus pulled away.</p>

                <p style={{ marginBottom: '1.5rem' }}>Elias sat in the dark car and watched her building shrink in the rear window and thought about the two-second gap between her stiffening and not stiffening when he&apos;d put his hand on her back. Two seconds. The same margin of tolerance that separated a structure that held from one that failed.</p>

                <p style={{ marginBottom: '1.5rem' }}>He was in trouble.</p>

                <p style={{ marginBottom: '1.5rem' }}>He called Marcus and told him to drive to the office. There was work to do. There was always work to do. He would sit at his desk and look at the Tower plans and not think about the fact that the woman he&apos;d hired to be a chess piece had looked at his gala and said <em>the truss work is the only honest thing in this room</em>, and she had been talking about the architecture, and she had also been talking about him.</p>

                <p style={{ marginBottom: '1.5rem' }}>The city moved past the window. Dark glass, scattered light, the skyline he&apos;d spent twenty years reshaping. His city. His buildings. His plan.</p>

                <p style={{ marginBottom: '1.5rem' }}>Her spine under his palm.</p>

                <p style={{ marginBottom: '2.5rem' }}>He closed his eyes.</p>
              </div>

              {/* Book 2 teaser */}
              <div
                style={{
                  borderTop: '1px solid #3d261c',
                  paddingTop: '2rem',
                  marginTop: '1rem',
                }}
              >
                <p
                  style={{
                    fontFamily: "'Cormorant Garant', serif",
                    fontSize: '1.0625rem',
                    color: '#8a7d70',
                    lineHeight: 1.8,
                    fontStyle: 'italic',
                  }}
                >
                  Clara&apos;s story continues in <strong style={{ color: '#b8944a' }}>The Blueprint of Blood</strong>, where the truth about what Elias knew before the Collapse — and who he threatened to keep it buried — changes everything between them. What she finds in her father&apos;s hidden diary will make her question not just Elias, but herself.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
                  <Link
                    href="https://www.amazon.com/dp/B0GRX7ZYJV"
                    target="_blank"
                    style={{
                      background: 'linear-gradient(to bottom, #c9a84c, #9a7d35)',
                      color: '#0a0908',
                      padding: '0.875rem 1.75rem',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.8125rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      fontWeight: 600,
                    }}
                  >
                    Start with Book 1
                  </Link>
                  <a
                    href="https://www.amazon.com/s?k=Ira+Soul+The+Ash+Series"
                    target="_blank"
                    style={{
                      border: '1px solid #3d261c',
                      color: '#b8944a',
                      padding: '0.875rem 1.75rem',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.8125rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                    }}
                  >
                    See All Books
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
