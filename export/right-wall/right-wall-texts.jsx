// right-wall-texts.jsx — narrative text blocks for the Right Wall
// Each block is sized for a 1357-wide HALF-column at native scale; the parent
// scales them to the available column width.

function TextBlock({ eyebrow, title, subtitle, body, accent }) {
  return (
    <div style={{
      position: 'absolute',
      left: 0, top: 0,
      width: 1357, height: 1200,
      padding: '150px 100px 140px',
      boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
    }}>
      {/* Eyebrow */}
      <div style={{
        fontFamily: SANS, fontSize: 20, fontWeight: 600,
        letterSpacing: '0.4em', color: GOLD,
        textTransform: 'uppercase', marginBottom: 28,
      }}>{eyebrow}</div>

      {/* Title */}
      <div style={{
        fontFamily: SERIF, fontSize: 68, fontWeight: 700,
        color: CREAM, lineHeight: 1.05, letterSpacing: '-0.01em',
        marginBottom: subtitle ? 14 : 22,
        textWrap: 'pretty',
      }}>{title}</div>

      {subtitle && (
        <div style={{
          fontFamily: SERIF, fontStyle: 'italic', fontSize: 28,
          color: accent || GOLD, letterSpacing: '0.04em',
          marginBottom: 22,
        }}>{subtitle}</div>
      )}

      {/* Ornament */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 12, marginBottom: 36,
      }}>
        <div style={{ height: 1, width: 80, background: GOLD }} />
        <div style={{ width: 8, height: 8, background: GOLD, transform: 'rotate(45deg)' }} />
        <div style={{ height: 1, width: 80, background: GOLD }} />
      </div>

      {/* Body */}
      <div style={{
        fontFamily: SANS, fontSize: 30, lineHeight: 1.55,
        color: CREAM, fontWeight: 300,
        maxWidth: 1080,
      }}>{body}</div>
    </div>
  );
}

function ElRanchitoBlock() {
  return (
    <TextBlock
      eyebrow="International Collaboration"
      title="El Ranchito"
      body={<>
        Founded through <span style={{ color: GOLD, fontWeight: 500 }}>El Ranchito</span>, an international collaboration linking artists in Cuba, Finland, Japan, and Spain. The project produced the first exclusively digital museum in Cuba, the Digital Museum of Dissidence, founded by Luis Manuel Otero Alcántara and Yanelys Núñez Leyva in 2016.
        {'\u00A0'}
        From the start, El Ranchito modeled how networked, transnational solidarity could sustain Cuban artists working outside state approval.
      </>}
    />
  );
}

function PENBlock() {
  return (
    <TextBlock
      eyebrow="Global Solidarity"
      title="PEN International"
      subtitle="A Statement to the World"
      body={<>
        <span style={{ color: GOLD, fontWeight: 500 }}>PEN International</span>, the global writers' organization, issued a public statement of solidarity with Cuba's independent artists, demanding the release of detained members of the San Isidro Movement and an end to the persecution of cultural workers on the island.
        {'\u00A0'}
        Their statement amplified Cuban voices through PEN chapters in dozens of countries, transforming a local crackdown into a global cause.
      </>}
    />
  );
}

function MuseoBlock() {
  return (
    <TextBlock
      eyebrow="Digital Resistance"
      title={<>Museo de la<br/>Disidencia</>}
      body={<div style={{ fontSize: 36, lineHeight: 1.5 }}>
        The first exclusively digital online museum from Cuba, launched in 2016 by <span style={{ color: GOLD, fontWeight: 500 }}>Luis Manuel Otero Alcántara</span> and <span style={{ color: GOLD, fontWeight: 500 }}>Yanelys Núñez Leyva</span>.
        {'\u00A0'}
        Hosted on servers outside the island, it provides Cuban art and dissent a space the state cannot reach.
      </div>}
    />
  );
}

function ExileEqualsBlock() {
  return (
    <TextBlock
      eyebrow="The Paradox of Exile"
      title={<>Exile Equals<br/>Greater Reach</>}
      body={<>
        After 2021, both founders were silenced on the island. <span style={{ color: GOLD, fontWeight: 500 }}>Otero Alcántara</span> was sentenced to five years in prison. <span style={{ color: GOLD, fontWeight: 500 }}>Núñez Leyva</span> fled to Spain.
        {'\u00A0'}
        Yet the museum endures. From exile, their reach has only grown — proving that scattering Cuban artists across the world only multiplies their voice.
      </>}
    />
  );
}

// Museo de la Disidencia — iframe the shared logo card (museo-logo.html).
// Sized for HALF a plank (1357 wide). The logo card is 820×600 native.
function SplatterImage() {
  // Scale the 820x600 card up to fill most of the half-plank (1357x1200).
  // Leave vertical room for padding. Target card width ~1100, keep aspect.
  const NATIVE_W = 820, NATIVE_H = 600;
  const CARD_SCALE = 1.35; // 820*1.35 = 1107, 600*1.35 = 810
  const scaledW = NATIVE_W * CARD_SCALE;
  const scaledH = NATIVE_H * CARD_SCALE;
  return (
    <div style={{
      position: 'absolute',
      left: 0, top: 0,
      width: 1357, height: 1200,
      display: 'flex', alignItems: 'center', justifyContent: 'flex-start',
      paddingLeft: 40,
      boxSizing: 'border-box',
    }}>
      <div style={{
        position: 'relative',
        width: scaledW, height: scaledH,
      }}>
        <iframe
          src="museo-logo.html"
          title="Museo de la Disidencia logo"
          style={{
            position: 'absolute',
            left: 0, top: 0,
            width: NATIVE_W, height: NATIVE_H,
            transformOrigin: 'top left',
            transform: `scale(${CARD_SCALE})`,
            border: 'none', display: 'block',
            background: 'transparent',
          }}
        />
      </div>
    </div>
  );
}


Object.assign(window, {
  TextBlock,
  ElRanchitoBlock, PENBlock, MuseoBlock, ExileEqualsBlock,
  SplatterImage,
});
