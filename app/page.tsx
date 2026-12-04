import Button from "@/components/Button";
import PhotoPanel from "@/components/PhotoPanel";

// Temporary home page while we finish the style guide.
export default function Home() {
  return (
    <main>
      <PhotoPanel photo="beach" tone="dark" className="style-hero-home">
        <span className="eyebrow">Ojochal, Costa Rica</span>
        <h1>PuraVidaTeens</h1>
        <p className="lead">Our new website is on its way. Take a look at our style guide.</p>
        <div style={{ marginTop: 22 }}>
          <Button href="/style/" variant="on-photo">
            See the style guide
          </Button>
        </div>
      </PhotoPanel>
    </main>
  );
}
