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
        <path fill="url(#river)" d="M451 610 Q786 584 1165 605L1352 740H326Z" />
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
      <svg
        className="kiteScene"
        viewBox="0 0 510 250"
        preserveAspectRatio="xMidYMax meet"
        fill="var(--near)"
      >
        <defs>
          <radialGradient id="sunGlow">
            <stop stopColor="#ffdd94" stopOpacity=".78" />
            <stop offset="1" stopColor="#ffb663" stopOpacity="0" />
          </radialGradient>
          <g id="tuft">
            <path d="M0 0q-2-12-10-19Q-3-16 1-8l-2-19Q3-20 3-9q5-10 14-12Q6-13 5 0Z" />
          </g>
        </defs>
        <ellipse cx="260" cy="203" rx="151" ry="73" fill="url(#sunGlow)" />
        <g className="kiteSway">
          <path
            d="M280 170Q347 155 389 50"
            stroke="#612e38"
            strokeWidth="1.2"
            fill="none"
          />
          <g transform="translate(390 48) rotate(21)">
            <path fill="#fc542e" d="M0-30 28-5 0 32-28-5Z" />
            <path fill="#ffbf42" d="M0-30 0-4-28-5ZM0-4 28-5 0 32Z" />
            <path
              d="M0-30V32M-28-5Q0-12 28-5"
              fill="none"
              stroke="#a83d2d"
              strokeWidth="1"
            />
            <path fill="#ec4521" d="M0 30l-7 10h14Z" />
            <g className="ribbon">
              <path
                d="M0 39c-9 22 18 26 7 51"
                fill="none"
                stroke="#c74027"
                strokeWidth="1.6"
              />
              <path
                fill="#f84827"
                d="M-9 51l17 4-2-8-12 11M2 70l14 8v-9L3 78M0 86l13 9-12 1Z"
              />
            </g>
          </g>
        </g>
        {/* Father in a veshti, with a towel over one shoulder. */}
        <g transform="translate(212 226)">
          <path d="M-10-84l2-11q-6-6-5-17 0-14 16-13 12 0 12 12l4 7-4 1q1 10-9 9l1 8 10 7-4 35h-31l-1-34Z" />
          <path d="M-15-112q-5-23 19-17l13 7-1 7q-16-6-31 3l-5 14-4-5Z" />
          <path fill="#f9b565" d="M-15-116q8-8 30-2-17-2-30 4Z" />
          <path d="M-14-53l27-1 8 44-38 1Z" />
          <path
            d="M-14-80l-7 23 2 23M11-79l12 22 17 7M-8-11l-2 12h10m12-12L14 1h9"
            fill="none"
            stroke="var(--near)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path fill="#f68a47" d="M-12-88l8-2-4 41-9 6Z" />
          <path fill="#fdd796" d="M-16-16l35-2v2l-35 2ZM6-53l-1 37-2-33Z" />
        </g>
        <g transform="translate(261 226)">
          <path d="M-13-72q-5-8 0-14l-4-3 7-1-1-4 8 1q5-5 13 1l5-1-1 6 4 3-5 2q0 11-9 13v4l7 5 3 29-25 1 1-27 7-6v-6Z" />
          <path d="M-11-34l25 1 4 16H6l-4-9-3 9h-12Z" />
          <path
            d="M-7-18l-4 19h7m16-19 4 19h7M-6-57l-5 12 17 5m1-18 10 7 9-11"
            stroke="var(--near)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            fill="#fb7641"
            d="M-6-64l13-2 6 6-3 7-4-3-1 20-16 1 2-15-5-2Z"
          />
        </g>
        <path d="M0 250Q136 225 200 224T510 250Z" />
        {[116, 129, 144, 170, 288, 299, 352, 365, 394].map((x, i) => (
          <use
            key={x}
            href="#tuft"
            transform={`translate(${x} ${227 + Math.abs(x - 228) * 0.09}) scale(${0.38 + (i % 4) * 0.17})`}
          />
        ))}
        {line(22, 24).map((v, i) => (
          <circle
            key={i}
            className="firefly"
            fill="#ffed91"
            cx={10 + v * 488}
            cy={155 + ((i * 37) % 90)}
            r={1 + (i % 3) * 0.65}
            style={{ animationDelay: -v * 6 + "s" }}
          />
        ))}
      </svg>
    </div>
  );
});
