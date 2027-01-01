import VisitInsights from "./VisitInsights";
import TamilReader from "./TamilReader";
export default function Footer() {
  return (
    <footer className="siteEnd">
      <div className="footerMap wrapFooter">
        <div>
          <a href="/" className="footName">
            Nanthish S
          </a>
          <p>Cybersecurity &amp; full-stack development</p>
          <TamilReader />
          <a className="toTop" href="#top">
            Back to top ↑
          </a>
        </div>
        <div>
          <strong>Explore</strong>
          <a href="/projects">Projects</a>
          <a href="/security">Security decisions</a>
          <a href="/releases">Apps &amp; releases</a>
          <a href="/labs">Student lab</a>
          <a href="/studio">Studio</a>
          <a href="/desk">Interactive desk</a>
          <a href="/desk#ask">Ask Nanthish</a>
          <a href="/systems">Engineering replay</a>
        </div>
        <div>
          <strong>My story</strong>
          <a href="/journey">Journey</a>
          <a href="/#ride">Train journey</a>
          <a href="/#postcards">Postcards</a>
          <a href="/credentials">Awards</a>
          <a href="/credentials#learning">Courses &amp; badges</a>
        </div>
        <div>
          <strong>Connect</strong>
          <a href="/profile">Recruiter brief</a>
          <a href="/resume.pdf" download>
            Resume ↓
          </a>
          <a href="/blog">Writing</a>
          <a href="/feed.xml">RSS feed</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
      <div className="endNotes">
        <span>
          © {new Date().getFullYear()} Nanthish S · Tamil Nadu, India
        </span>
        <details id="credits">
          <summary>Credits &amp; privacy</summary>
          <p>
            My writing and personal artwork © Nanthish S. Project teams and
            third-party creators retain their own credits.{" "}
            <a href="mailto:nanthishvaran17@gmail.com?subject=Portfolio%20credit">
              Ask about reuse or correct a credit
            </a>
            .
          </p>
          <p>
            Type by the{" "}
            <a href="/type/OFL.txt">Plus Jakarta Sans Project Authors</a>. Icons
            by Lucide contributors and Cole Bemis.{" "}
            <a href="/notices.txt">Icon and software licences</a> ·{" "}
            <a href="https://github.com/nanthishvaran17/Portfolio-for-Nanthish">
              Site source
            </a>
          </p>
          <p>
            This browser remembers your theme, story language, saved projects,
            sound and low-power preferences. Clearing site data removes those
            choices. Sending the contact form shares your name, email, topic,
            subject and message with FormSubmit for delivery. You can also{" "}
            <a href="mailto:nanthishvaran17@gmail.com">email me directly</a>.
          </p>
          <VisitInsights />
        </details>
      </div>
    </footer>
  );
}
