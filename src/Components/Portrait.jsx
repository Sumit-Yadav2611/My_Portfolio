// The two clipping paths are in the original square photo's coordinate system.
// The hair extends above the disk, while the shoulders follow its lower edge.
export function Portrait() {
  return (
    <svg viewBox="0 0 500 475" className="portrait" role="img" aria-labelledby="portrait-name">
      <title id="portrait-name">Sumit Yadav</title>
      <defs>
        <linearGradient id="blue" x1=".2" x2=".8" y2="1">
          <stop stopColor="#517fff" />
          <stop offset="1" stopColor="#1649de" />
        </linearGradient>
        <pattern id="grid" width="29" height="29" patternUnits="userSpaceOnUse">
          <path d="M0 29V0H29" fill="none" stroke="#fff" strokeOpacity=".23" />
        </pattern>
        <clipPath id="frame">
          <path d="M58 0H442V256a192 192 0 0 1-384 0Z" />
        </clipPath>
        <clipPath id="silhouette">
          <path d="M92 1280C99 1119 135 1031 154 922Q159 865 184 840C215 804 325 762 389 721Q400 692 428 676Q438 650 460 630L471 600Q448 571 438 533L432 498Q405 499 397 463C395 449 379 421 384 387Q388 355 414 358L414 317C403 297 383 273 388 243C391 204 388 179 421 141Q432 122 449 115C466 101 479 76 510 72Q539 70 545 75C575 65 607 54 641 69Q672 77 693 91C742 106 761 144 795 174Q817 199 808 248C802 280 790 303 783 340L783 389Q786 459 770 511Q754 548 751 581Q763 596 771 612Q849 644 954 659C1023 667 1074 690 1102 736C1167 836 1189 981 1280 1131V1280Z" />
        </clipPath>
      </defs>

      <circle cx="250" cy="256" r="207" fill="none" stroke="currentColor" opacity=".34" strokeDasharray="4 7" />
      <circle cx="250" cy="256" r="192" fill="url(#blue)" />
      <circle cx="250" cy="256" r="192" fill="url(#grid)" />
      <g clipPath="url(#frame)">
        <g transform="translate(28 -13) scale(.365)" clipPath="url(#silhouette)">
          <image href="/profile-photo.jpg" width="1280" height="1280" style={{filter:"grayscale(1) contrast(1.09)"}} />
        </g>
      </g>

      <g fill="currentColor">
        <path d="M89 41q3 31 30 33-27 3-30 34-4-31-31-34 27-2 31-33Z" />
        <path d="M124 33q1 13 13 15-12 2-13 15-2-13-13-15 11-2 13-15Z" />
        <path d="M448 331q2 23 22 25-20 2-22 24-3-22-23-24 20-2 23-25Z" />
        <circle cx="52" cy="318" r="5" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="4.7" strokeLinecap="round" strokeLinejoin="round" transform="translate(409 85) rotate(12)">
        <path d="m-16-14-16 14 16 14M16-14 32 0 16 14M7-24-7 24" />
      </g>
    </svg>
  );
}
