import { ProjectSketch } from "./ProjectSketch";
import { projects } from "@/data/projects";
import Image from "next/image";
import {
  type LucideIcon,
  Check,
  ShieldCheck,
  GraduationCap,
  Compass,
  Search,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

export default function ReelArt({
  index,
  Icon,
  group,
  ta,
}: {
  index: number;
  Icon: LucideIcon;
  group: string;
  ta: boolean;
}) {
  return (
    <div className="workArt" aria-hidden="true">
      <svg
        viewBox="0 0 720 290"
        preserveAspectRatio="xMidYMid slice"
        className="artLines"
      >
        {Array.from({ length: 13 }, (_, n) => (
          <path
            key={n}
            d={`M-30 ${130 + n * 14} Q145 ${-14 + n * 4} 337 ${133 + n * 13} T750 ${45 + n * 12}`}
            fill="none"
            stroke="white"
            opacity=".32"
          />
        ))}
      </svg>
      <div className="artOrbit" />
      <div className="artScene">
        {index === 0 ? (
          <div className="contestMock">
            <div className="mockTop">
              <i />
              Contest overview <span>Sample data</span>
            </div>
            <div className="mockPlots">
              <div>
                <small>Attendance</small>
                <div className="mockRing">
                  <strong>80%</strong>
                </div>
              </div>
              <div>
                <small>Problems solved</small>
                <div className="plotBars">
                  {[3, 10, 20, 12, 3].map((n, i) => (
                    <div key={i}>
                      <i
                        style={{
                          height: n * 4 + "%",
                          animationDelay: i * 55 + "ms",
                        }}
                      />
                      {i}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mockStatus">
              <b>
                <Check size={15} />
                48 attended
              </b>
              <span>10 absent</span>
              <span>2 pending</span>
            </div>
          </div>
        ) : index === 1 || index === 2 ? (
          <>
            <Image
              className="artPhone"
              src={index === 1 ? "/nexus.png" : "/mestri.png"}
              width={162}
              height={350}
              alt=""
            />
            <div className="phoneCaption">
              {index === 1 ? <ShieldCheck /> : <Wallet />}
              <strong>{index === 1 ? "Mentor view" : "மீதிக் கூலி"}</strong>
              <span>{index === 1 ? "Assigned students" : "₹2,500"}</span>
            </div>
          </>
        ) : index === 4 ? (
          <div className="awardMock">
            <Compass className="bigCompass" />
            <div>
              <GraduationCap />
              <strong>1st prize</strong>
              <span>AI for Education</span>
            </div>
          </div>
        ) : index === 3 ? (
          <div className="pageMock">
            <FilesGraphic />
            <div>
              <Search />
              Search scanned pages
            </div>
          </div>
        ) : index < projects.length ? (
          <ProjectSketch ta={ta} name={projects[index][1]} Icon={Icon} />
        ) : (
          <div className="symbolMock">
            <div />
            <div />
            <div>
              <small>N. / {String(index + 1).padStart(2, "0")}</small>
              <Icon strokeWidth={1.35} />
              <strong>
                {group} <ArrowUpRight size={15} />
              </strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
function FilesGraphic() {
  return (
    <svg viewBox="0 0 160 180">
      <rect x="14" y="16" width="116" height="13" rx="5" fill="currentColor" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x="14"
          y={45 + i * 16}
          width={i % 3 === 1 ? 90 : 130}
          height="7"
          rx="3"
          fill="currentColor"
          opacity=".22"
        />
      ))}
    </svg>
  );
}
