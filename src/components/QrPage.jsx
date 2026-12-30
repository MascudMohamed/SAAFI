import { useRef, useState } from "react";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { getSiteUrl, saveSiteUrl, toPublicUrl } from "../config/site.js";

const QR_STYLE = { level: "Q", marginSize: 4, fgColor: "#302016", bgColor: "#FFFFFF" };

function download(href, filename) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.click();
}

/** Owner page: set the public address, then download or print the table card. */
export default function QrPage() {
  const [siteUrl, setSiteUrl] = useState(getSiteUrl);
  const [draft, setDraft] = useState(siteUrl ?? "");
  const [message, setMessage] = useState(null);
  const canvasRef = useRef(null);
  const svgRef = useRef(null);

  const save = (event) => {
    event.preventDefault();
    if (!draft.trim()) {
      saveSiteUrl(null);
      const automatic = getSiteUrl();
      setSiteUrl(automatic);
      setDraft(automatic ?? "");
      setMessage({ text: automatic ? "Using the website’s own address." : "Address cleared." });
      return;
    }
    const url = toPublicUrl(draft);
    if (!url) {
      setMessage({ error: true, text: "Enter the public https address of the website. Localhost and private addresses won’t open on a guest’s phone." });
      return;
    }
    saveSiteUrl(url);
    setSiteUrl(url);
    setDraft(url);
    setMessage({ text: "Saved in this browser. Scan the code to confirm it opens the menu before printing." });
  };

  const downloadPng = () => download(canvasRef.current.toDataURL("image/png"), "saafi-menu-qr.png");
  const downloadSvg = () => {
    const markup = new XMLSerializer().serializeToString(svgRef.current);
    const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
    download(url, "saafi-menu-qr.svg");
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <main className="qr-page">
      <div className="qr-controls">
        <a className="text-link qr-back" href="#home"><ArrowLeft size={17} aria-hidden="true" /> Back to the website</a>
        <h1>Table QR code</h1>
        <p>Guests scan this code at the table to open the menu.</p>

        <form onSubmit={save} noValidate>
          <label htmlFor="site-url">Website address</label>
          <div className="qr-field">
            <input
              id="site-url"
              type="url"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="https://"
              aria-describedby="site-url-message"
              aria-invalid={Boolean(message?.error)}
            />
            <button type="submit" className="button button-dark">Save</button>
          </div>
          <p id="site-url-message" className={message?.error ? "qr-message is-error" : "qr-message"} role="status">{message?.text}</p>
        </form>

        {siteUrl && (
          <div className="qr-actions">
            <button type="button" className="button button-gold" onClick={() => window.print()}><Printer size={18} /> Print A5 card</button>
            <button type="button" className="button button-outline" onClick={downloadPng}><Download size={18} /> PNG</button>
            <button type="button" className="button button-outline" onClick={downloadSvg}><Download size={18} /> SVG</button>
            <p>In the print window choose A5 paper, no margins, and turn on background graphics.</p>
          </div>
        )}
      </div>

      {siteUrl ? (
        <article className="table-card" aria-label="Printable table card">
          <div className="table-card-frame">
            <img src="/images/saafi-delights-logo.webp" alt="Saafi Delights Coffee • Kitchen" />
            <h2>SCAN TO EXPLORE OUR MENU</h2>
            <div className="table-card-code">
              <QRCodeSVG ref={svgRef} value={siteUrl} size={1024} {...QR_STYLE} title="QR code for the Saafi Delights menu" />
            </div>
            <p>Point your camera at the QR code to discover our menu.</p>
            <p className="table-card-url">{siteUrl.replace(/^https:\/\//, "").replace(/\/$/, "")}</p>
          </div>
        </article>
      ) : (
        <div className="qr-empty" role="alert">
          <h2>Set the website address first</h2>
          <p>This site isn’t published yet, so there is no address for guests to open. Publish it, then open this page on the live website, or enter the public address here.</p>
        </div>
      )}
      {siteUrl && <QRCodeCanvas ref={canvasRef} value={siteUrl} size={2048} {...QR_STYLE} hidden />}
    </main>
  );
}
