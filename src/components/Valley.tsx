import { memo } from "react";
function line(seed: number, n: number) {
  let state = seed;
  return Array.from({ length: n }, () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  });
}
function ridge(heights: number[], seed: number, noise: number) {
  const rand = line(seed, 401);
  const points = rand.map((r, i) => {
    const p = (i / 400) * (heights.length - 1),
      a = Math.floor(p),
      t = p - a;
    return [
      i * 4,
      Math.round(
        heights[a] * (1 - t) +
          (heights[a + 1] ?? heights[a]) * t +
          (r - 0.5) * noise +
          Math.sin(i * 0.45) * noise * 0.55 +
          Math.sin(i * 0.17) * noise,
      ),
    ];
  });
  return "M0 740 L" + points.map((p) => p.join(" ")).join(" ") + " L1600 740Z";
}
const fields = [
  [
    246, 285, 319, 305, 398, 434, 452, 471, 453, 411, 392, 345, 363, 322, 254,
    286, 220,
  ],
  [
    314, 343, 378, 401, 385, 441, 503, 490, 526, 489, 456, 465, 424, 377, 350,
    297, 268,
  ],
  [
    308, 382, 425, 459, 483, 516, 500, 538, 564, 535, 524, 490, 467, 435, 374,
    408, 368,
  ],
  [
    425, 440, 480, 490, 525, 550, 592, 603, 583, 565, 543, 517, 520, 481, 467,
    438, 415,
  ],
  [
    503, 524, 548, 565, 573, 606, 623, 641, 628, 608, 609, 577, 557, 555, 530,
    512, 483,
  ],
];
export default memo(function Valley() {
  return (
    <div className="valley" aria-hidden="true">
      <div className="heavens" />
      <div className="orb" />
      <svg
        className="terrain"
        viewBox="0 0 1600 740"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="river" x2="0" y2="1">
            <stop stopColor="var(--mist)" />
            <stop offset="1" stopColor="var(--water)" />
          </linearGradient>
          <linearGradient id="beam">
            <stop stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <g id="grove">
            <path d="M-2 2Q4 -40 -7 -84Q8 -50 3 2" />
            <g transform="translate(-7 -80)">
              {[-95, -60, -35, -12, 25, 58, 93].map((a) => (
                <path
                  key={a}
                  transform={"rotate(" + a + ")"}
                  d="M0 0Q9 -28 38 -17Q19 -20 13 -10L11 -13L10 -8L6 -10Z"
                />
              ))}
            </g>
          </g>
          <g id="house">
            <path fill="var(--wall)" d="M0 0v-17h36V0" />
            <path fill="var(--tile)" d="M-4 -17L4 -26H30L40 -17Z" />
            <path d="M6 0V-11H12V0M21 -5V-12H29V-5" fill="var(--light)" />
          </g>
          <g id="tower">
            <path d="M-6 0L-1 -105H1L6 0Z" />
            <g className="rotor">
              {[0, 120, 240].map((a) => (
                <path
                  key={a}
                  d="M0 0Q-8 -20 1 -61L3 -13Z"
                  transform={"rotate(" + a + ")"}
                />
              ))}
              <circle r="4" />
            </g>
          </g>
          <g id="coach">
            <rect width="101" height="24" rx="4" fill="#fff1ce" />
            <path fill="#ea5c34" d="M0 2V0H101V2ZM0 17H101V23H0Z" />
            <path fill="#153b59" d="M2 23H99V27H2Z" />
            {Array.from({ length: 9 }, (_, i) => (
              <rect
                key={i}
                x={6 + 10.2 * i}
                y="6"
                width="7"
                height="8"
                rx="1.4"
                fill="var(--window)"
              />
            ))}
          </g>
          <g id="bird">
            <path
              d="M0 0Q7 -2 14 6Q17 -3 27 -6"
              fill="none"
              stroke="var(--farInk)"
              strokeLinecap="round"
              strokeWidth="2.6"
            />
          </g>
          <g id="foliage">
            <circle r="13" cy="-6" />
            <circle r="12" cy="-2" cx="10" />
            <circle r="9" cx="-12" />
          </g>
        </defs>
        <g className="starField">
          {line(21, 80).map((r, i) => (
            <circle
              fill="white"
              key={i}
              cx={20 * i}
              cy={r * 400}
              r={(i % 3) * 0.7 + 0.5}
            />
          ))}
        </g>
        <g fill="url(#beam)" className="wisps">
          {line(129, 18).map((r, i) => (
            <ellipse
              key={i}
              cx={(i % 2 ? 1300 : 180) + r * 170}
              cy={Math.round(r * 360 + 20)}
              rx={95 + r * 240}
              ry={2 + 5 * r}
            />
          ))}
        </g>
        <g className="flock">
          {[
            [235, 162, 1],
            [278, 135, 0.7],
            [199, 139, 0.63],
            [155, 163, 0.9],
            [289, 190, 0.5],
            [325, 159, 0.65],
          ].map(([x, y, k]) => (
            <use
              key={x}
              href="#bird"
              transform={"translate(" + x + " " + y + ") scale(" + k + ")"}
            />
          ))}
        </g>
        {fields.map((row, i) => (
          <g key={i} className={"hills hills" + i}>
            <path
              d={ridge(row, 83 + i * 172, 5 + i)}
              fill={"var(--land" + i + ")"}
            />
            {i === 1 && (
              <g fill="var(--farInk)" opacity=".75">
                {[
                  [113, 350, 1],
                  [216, 372, 0.64],
                  [1234, 374, 0.75],
                  [1310, 363, 1.18],
                  [1420, 302, 0.68],
                ].map(([x, y, k]) => (
                  <use
                    key={x}
                    href="#tower"
                    transform={
                      "translate(" + x + " " + (y + 20) + ") scale(" + k + ")"
                    }
                  />
                ))}
              </g>
            )}
            {i === 3 && (
              <g fill="var(--farInk)">
                {line(164, 17).map((r, j) => (
                  <use
                    key={j}
                    href="#house"
                    x={164 + j * 18}
                    y={478 + j * 5 + r * 13}
                  />
                ))}
                <g transform="translate(334 506)" fill="var(--tile)">
                  {[0, 1, 2, 3, 4, 5, 6].map((j) => (
                    <path
                      key={j}
                      transform={
                        "translate(0 " +
                        -10 * j +
                        ") scale(" +
                        (1 - j * 0.09) +
                        " 1)"
                      }
                      d="M-21 0L-18 -9L-24 -13H24L18 -9L21 0Z"
                    />
                  ))}
                  <path d="M-10 -72L-7 -82H7L10 -72" />
                  <path stroke="currentColor" d="M0 -82v-7" />
                </g>
                <g transform="translate(1092 526)">
                  <path d="M0 0v-44h57v-22h47v22h69V0" fill="var(--wall)" />
                  <path
                    d="M-3 -44H57L80 -77L105 -44H178"
                    fill="none"
                    stroke="var(--tile)"
                    strokeWidth="6"
                  />
                  {Array.from({ length: 3 }, (_, a) => (
                    <path
                      key={a}
                      stroke="var(--light)"
                      strokeWidth="7"
                      strokeDasharray="6 5"
                      d={"M6 " + (-33 + a * 12) + "h160"}
                    />
                  ))}
                </g>
              </g>
            )}
          </g>
        ))}
        <path fill="url(#river)" d="M481 606 Q786 585 1165 604L1352 740H326Z" />
        {line(27, 62).map((r, i) => (
          <path
            key={i}
            stroke="var(--mist)"
            opacity=".48"
            strokeWidth="2"
            strokeLinecap="round"
            d={"M" + (415 + r * 760) + " " + (607 + i * 2) + "h" + r * 68}
          />
        ))}
        <g fill="var(--bridge)">
          <path d="M0 593H1600V603H0Z" />
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + i * 110 + " 602)"}
              d="M0 0H110V64H103Q101 10 55 10Q9 10 7 64H0Z"
            />
          ))}
        </g>
        <g className="journeyTrain">
          {[-4, -3, -2, -1, 0, 1, 2, 3].map((i) => (
            <use key={i} href="#coach" x={i * 103} y="566" />
          ))}
          <path fill="#ec532a" d="M411 566H458Q478 567 494 590H411Z" />
          <path fill="#ffe6ae" d="M411 581H487L490 585H411Z" />
          <path
            fill="#18335a"
            d="M444 570H468L479 579H444ZM412 590H494V593H412Z"
          />
          <circle cx="488" cy="585" r="3" fill="#fffae1" />
        </g>
        <g fill="var(--front)">
          <path
            d={ridge(
              [
                453, 487, 515, 590, 611, 641, 660, 710, 761, 735, 681, 666, 631,
                579, 560, 498, 488,
              ],
              78,
              4,
            )}
          />
          {[
            [60, 485, 1.8],
            [115, 526, 1.1],
            [236, 569, 1.4],
            [277, 594, 0.8],
            [412, 632, 0.72],
            [1299, 604, 0.77],
            [1360, 574, 1.4],
            [1397, 577, 0.96],
            [1480, 540, 1.8],
            [1541, 550, 1.42],
          ].map(([x, y, k]) => (
            <use
              key={x}
              href="#grove"
              transform={"translate(" + x + " " + y + ") scale(" + k + ")"}
            />
          ))}
          {line(89, 90).map((r, i) => (
            <use
              key={i}
              href="#foliage"
              x={i * 18}
              y={502 + 238 * Math.sin((i / 90) * Math.PI) + r * 19}
            />
          ))}
        </g>
        <path
          d={ridge(
            [
              562, 591, 625, 661, 693, 717, 751, 767, 795, 779, 754, 717, 693,
              673, 642, 615, 570,
            ],
            173,
            8,
          )}
          fill="var(--near)"
        />
      </svg>
    </div>
  );
});
