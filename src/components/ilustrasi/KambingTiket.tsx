/**
 * Muka kambing dari game Petualangan Susu Sukawa (kambing-normal.svg dan kambing-senang.svg),
 * dengan kaleng susu di belakangnya. Gerakannya diatur kelas .kt-* di globals.css.
 */
export const KambingTiket = ({ className }: { className?: string }) => (
  <svg viewBox="0 -44 404 340" fill="none" aria-hidden="true" className={className} strokeLinecap="round" strokeLinejoin="round">
    <g stroke="#59392F" strokeWidth="5.4">
      <path d="M383 92c26 2 26 62-2 64" strokeWidth="9" />
      <path d="M250 12h98c0 24 34 34 34 72v230H216V84c0-38 34-48 34-72Z" fill="#BFE6F2" />
      <path d="M326 14h22c0 24 34 34 34 72v228h-34V88c0-34-22-46-22-74Z" fill="#8FCBE0" stroke="none" />
      <path d="M216 100h166v34H216z" fill="#F9C6D3" />
      <path d="M250 12h98c0 24 34 34 34 72v230H216V84c0-38 34-48 34-72Z" />
      <rect x="236" y="-16" width="126" height="29" rx="12" fill="#E3F5FA" />
      <path d="M272-17c0-26 54-26 54 0" />
    </g>
    <g className="kt-kepala">
      <g>
        <path transform="translate(114.2 252)" d="M1.8 0C-4.2 28 4.8 60 26.8 72C26.8 61 32.8 53 35.8 53L46.8 63C59.8 46 62.8 24 60.8 6L1.8 0Z" fill="#FFF6DD" />
        <path transform="translate(114.2 252)" d="M1.8 0C-4.2 28 4.8 60 26.8 72C26.8 61 32.8 53 35.8 53L46.8 63C59.8 46 62.8 24 60.8 6L1.8 0Z" fill="none" stroke="#59392F" strokeWidth="5.4" />
        <path transform="translate(124 277)" d="M0 0C2 18 6 27 12 35C20 13 35 34 44 1L0 0Z" fill="#ECD1A8" />
        <path transform="translate(49.6 7)" d="M36.4 91C-6.6 75 -9.6 23 17.4 4C28.4 -5 34.4 2 29.4 16C21.4 40 59.4 46 72.4 61L36.4 91Z" fill="#704738" />
        <path transform="translate(49.6 7)" d="M36.4 91C-6.6 75 -9.6 23 17.4 4C28.4 -5 34.4 2 29.4 16C21.4 40 59.4 46 72.4 61L36.4 91Z" fill="none" stroke="#59392F" strokeWidth="5.4" />
        <path transform="translate(186 7.2)" d="M0 61.8C32 35.8 60 44.8 66 8.8C68 -4.2 79 -2.2 82 10.8C91 54.8 54 83.8 28 90.8L0 61.8Z" fill="#704738" />
        <path transform="translate(186 7.2)" d="M0 61.8C32 35.8 60 44.8 66 8.8C68 -4.2 79 -2.2 82 10.8C91 54.8 54 83.8 28 90.8L0 61.8Z" fill="none" stroke="#59392F" strokeWidth="5.4" />
        <path transform="translate(55 39)" d="M0 4C7 6 15 4 21 0" fill="none" stroke="#A47150" strokeWidth="4.2" />
        <path transform="translate(57 54)" d="M0 10C12 12 24 7 29 0" fill="none" stroke="#A47150" strokeWidth="4.2" />
        <path transform="translate(246 42)" d="M0 0C4 5 13 8 19 9" fill="none" stroke="#A47150" strokeWidth="4.2" />
        <path transform="translate(227 55)" d="M0 0C3 10 12 14 24 17" fill="none" stroke="#A47150" strokeWidth="4.2" />
        <path transform="translate(57 13.8)" d="M0 21.2C0 13.2 12 -1.8 17 0.2C13 7.2 8 11.2 7 21.2L0 21.2Z" fill="#CD9672" />
        <path transform="translate(256 14.9)" d="M0 0.1C6 -1.9 10 16.1 7 24.1C1 16.1 2 5.1 0 0.1L0 0.1Z" fill="#CD9672" />
      </g>
      <g className="kt-telinga-kiri">
        <path transform="translate(7 117.6)" d="M70 5.4C33 -13.6 2 19.4 0 68.4C-1 108.4 14 126.4 34 109.4C55 92.4 39 50.4 75 36.4L70 5.4Z" fill="#D9A16E" />
        <path transform="translate(7 117.6)" d="M70 5.4C33 -13.6 2 19.4 0 68.4C-1 108.4 14 126.4 34 109.4C55 92.4 39 50.4 75 36.4L70 5.4Z" fill="none" stroke="#59392F" strokeWidth="5.4" />
        <path transform="translate(17.1 137)" d="M34.9 0C-2.1 1 -7.1 66 7.9 81C23.9 74 10.9 37 34.9 0L34.9 0Z" fill="#FFBCC1" />
      </g>
      <g className="kt-telinga-kanan">
        <path transform="translate(238 104.7)" d="M0 4.3C40 -8.7 73 8.3 94 46.3C110 76.3 116 114.3 90 122.3C60 133.3 49 95.3 32 79.3C21 58.3 10 53.3 0 48.3L0 4.3Z" fill="#D9A16E" />
        <path transform="translate(238 104.7)" d="M0 4.3C40 -8.7 73 8.3 94 46.3C110 76.3 116 114.3 90 122.3C60 133.3 49 95.3 32 79.3C21 58.3 10 53.3 0 48.3L0 4.3Z" fill="none" stroke="#59392F" strokeWidth="5.4" />
        <path transform="translate(272 128)" d="M0 0C31 -2 69 46 59 79C49 97 34 73 25 49C17 24 4 10 0 0L0 0Z" fill="#FFBEC0" />
        <path transform="translate(281 118)" d="M0 0C26 5 41 28 44 37C23 16 11 15 0 0L0 0Z" fill="#FFE0B3" />
      </g>
      <path transform="translate(36 55)" d="M11 108C11 40 55 2 117 1C183 -8 234 43 234 103C234 128 253 146 234 176C213 212 165 228 113 227C50 227 -2 199 0 152C1 136 11 124 11 108L11 108Z" fill="#FFF6DD" />
      <path transform="translate(36 55)" d="M11 108C11 40 55 2 117 1C183 -8 234 43 234 103C234 128 253 146 234 176C213 212 165 228 113 227C50 227 -2 199 0 152C1 136 11 124 11 108L11 108Z" fill="none" stroke="#59392F" strokeWidth="5.4" />
      <path transform="translate(42 217)" d="M0 7C42 57 183 67 230 0C216 50 154 64 101 62C52 61 10 41 0 7L0 7Z" fill="#ECD1A8" />
      <path transform="translate(49.8 72)" d="M0.2 95C-2.8 51 24.2 11 58.2 0C91.2 20 50.2 31 69.2 57C85.2 80 57.2 117 33.2 115C15.2 113 10.2 103 0.2 95L0.2 95Z" fill="#D9A16E" />
      <path transform="translate(188.2 66)" d="M14.8 0C57.8 14 83.8 58 77.8 101C58.8 122 33.8 108 20.8 91C-1.2 62 21.8 52 4.8 35C-6.2 24 3.8 5 14.8 0L14.8 0Z" fill="#D9A16E" />
      <path transform="translate(53 94)" d="M0 48C4 24 18 4 31 0C27 15 14 16 0 48L0 48Z" fill="#F8CD9C" />
      <path transform="translate(86 23.6)" d="M4 56.4C-11 28.4 19 13.4 42 20.4C56 -0.6 81 -5.6 104 6.4C95 8.4 91 13.4 90 18.4C122 9.4 145 31.4 132 52.4C123 67.4 106 69.4 96 61.4C93 82.4 63 93.4 47 71.4C30 83.4 12 75.4 13 61.4L4 56.4Z" fill="#FFF6DD" />
      <path transform="translate(86 23.6)" d="M4 56.4C-11 28.4 19 13.4 42 20.4C56 -0.6 81 -5.6 104 6.4C95 8.4 91 13.4 90 18.4C122 9.4 145 31.4 132 52.4C123 67.4 106 69.4 96 61.4C93 82.4 63 93.4 47 71.4C30 83.4 12 75.4 13 61.4L4 56.4Z" fill="none" stroke="#59392F" strokeWidth="5" />
      <path transform="translate(104 68)" d="M0 15C12 26 21 14 31 15C51 37 64 14 74 7C89 18 104 8 111 0C110 18 90 23 76 12C70 35 47 42 29 23C17 33 4 29 0 15L0 15Z" fill="#ECD1A8" />
      <path transform="translate(101 50.7)" d="M0 12.3C2 0.3 22 -2.7 30 2.3C17 3.3 14 13.3 0 12.3L0 12.3Z" fill="#FFFFFF" />
      <path transform="translate(137 32.7)" d="M0 17.3C4 5.3 25 -1.7 35 0.3C16 3.3 20 14.3 0 17.3L0 17.3Z" fill="#FFFFFF" />
      <path transform="translate(75.3 116.9)" d="M0 8C7.4 -0.3 21.4 -3.1 32.6 4.3" fill="none" stroke="#59392F" strokeWidth="4.9" />
      <path transform="translate(59.5 195.7)" d="M0 11.3C-0.9 -1.8 37.2 -4.5 40.9 8.5C44.6 21.5 4.7 25.2 0 11.3L0 11.3Z" fill="#FFAFB3" />
      <path transform="translate(67.9 205.1)" d="M1.9 0L0 3.7" fill="none" stroke="#FFE0D7" strokeWidth="2.4" />
      <path transform="translate(75.4 204.1)" d="M1.9 0L0 3.7" fill="none" stroke="#FFE0D7" strokeWidth="2.4" />
      <path transform="translate(189 113.4)" d="M0 8.6C8 -0.4 23 -3.4 35 4.6" fill="none" stroke="#59392F" strokeWidth="5.3" />
      <path transform="translate(203 194.9)" d="M0 12.1C-1 -1.9 40 -4.9 44 9.1C48 23.1 5 27.1 0 12.1L0 12.1Z" fill="#FFAFB3" />
      <path transform="translate(212 205)" d="M2 0L0 4" fill="none" stroke="#FFE0D7" strokeWidth="2.6" />
      <path transform="translate(220 204)" d="M2 0L0 4" fill="none" stroke="#FFE0D7" strokeWidth="2.6" />
      <path transform="translate(93 191.5)" d="M0 38.5C-1 -10.5 98 -13.5 109 33.5C116 79.5 13 86.5 0 38.5L0 38.5Z" fill="#FFEACF" />
      <path transform="translate(129.5 199.7)" d="M0.5 7.3C2.5 -1.7 29.5 -2.7 33.5 6.3C36.5 14.3 23.5 23.3 17.5 23.3C8.5 23.3 -2.5 14.3 0.5 7.3L0.5 7.3Z" fill="#F7A89B" />
      <path transform="translate(129.5 199.7)" d="M0.5 7.3C2.5 -1.7 29.5 -2.7 33.5 6.3C36.5 14.3 23.5 23.3 17.5 23.3C8.5 23.3 -2.5 14.3 0.5 7.3L0.5 7.3Z" fill="none" stroke="#864C43" strokeWidth="3.6" />
      <path transform="translate(137 205)" d="M0 2L7 0" fill="none" stroke="#FFD7C6" strokeWidth="3" />
      <g className="kt-normal">
        <path transform="translate(69.7 135.3)" d="M0 31.5C0 -6.6 41.9 -12.2 43.7 26C48.4 65 2.8 69.7 0 31.5L0 31.5Z" fill="#183754" />
        <path transform="translate(69.7 135.3)" d="M0 31.5C0 -6.6 41.9 -12.2 43.7 26C48.4 65 2.8 69.7 0 31.5L0 31.5Z" fill="none" stroke="#382F38" strokeWidth="3.3" />
        <path transform="translate(75.3 170.5)" d="M0 2.8C10.2 13 25.1 14 33.5 0C30.7 23.3 5.6 26 0 2.8L0 2.8Z" fill="#396182" />
        <path transform="translate(78.3 144)" d="M14.3 7.9C14.3 12.3 11.1 15.8 7.2 15.8C3.2 15.8 0 12.3 0 7.9C0 3.5 3.2 0 7.2 0C11.1 0 14.3 3.5 14.3 7.9Z" fill="#FFFFFF" />
        <path transform="translate(98 167.9)" d="M6.7 3.5C6.7 5.5 5.2 7.1 3.3 7.1C1.5 7.1 0 5.5 0 3.5C0 1.6 1.5 0 3.3 0C5.2 0 6.7 1.6 6.7 3.5Z" fill="#E1F6FF" />
        <path transform="translate(183 133.1)" d="M0 33.9C0 -7.1 45 -13.1 47 27.9C52 69.9 3 74.9 0 33.9L0 33.9Z" fill="#183754" />
        <path transform="translate(183 133.1)" d="M0 33.9C0 -7.1 45 -13.1 47 27.9C52 69.9 3 74.9 0 33.9L0 33.9Z" fill="none" stroke="#382F38" strokeWidth="3.6" />
        <path transform="translate(189 171)" d="M0 3C11 14 27 15 36 0C33 25 6 28 0 3L0 3Z" fill="#396182" />
        <path transform="translate(192.3 142.5)" d="M15.4 8.5C15.4 13.2 12 17 7.7 17C3.4 17 0 13.2 0 8.5C0 3.8 3.4 0 7.7 0C12 0 15.4 3.8 15.4 8.5Z" fill="#FFFFFF" />
        <path transform="translate(213.4 168.2)" d="M7.2 3.8C7.2 5.9 5.6 7.6 3.6 7.6C1.6 7.6 0 5.9 0 3.8C0 1.7 1.6 0 3.6 0C5.6 0 7.2 1.7 7.2 3.8Z" fill="#E1F6FF" />
        <path transform="translate(134 232)" d="M0 8C8 6 11 2 13 0C18 6 24 6 29 6C29 25 3 27 0 8L0 8Z" fill="#F59A94" />
        <path transform="translate(134 232)" d="M0 8C8 6 11 2 13 0C18 6 24 6 29 6C29 25 3 27 0 8L0 8Z" fill="none" stroke="#59392F" strokeWidth="3.4" />
        <path transform="translate(119 229)" d="M0 3C6 16 23 15 28 2C38 16 52 10 57 0" fill="none" stroke="#59392F" strokeWidth="5" />
      </g>
      <g className="kt-senang">
        <path transform="translate(72.5 150.7)" d="M0 17C4.7 -3.4 30.7 -7.1 39.1 15.2" fill="none" stroke="#183754" strokeWidth="7.4" />
        <path transform="translate(186 149.7)" d="M0 18.3C5 -3.7 33 -7.7 42 16.3" fill="none" stroke="#183754" strokeWidth="8" />
        <path transform="translate(115 227)" d="M0 3C17 10 45 11 66 0C65 44 7 50 0 3L0 3Z" fill="#803F42" />
        <path transform="translate(115 227)" d="M0 3C17 10 45 11 66 0C65 44 7 50 0 3L0 3Z" fill="none" stroke="#59392F" strokeWidth="4" />
        <path transform="translate(128 243.1)" d="M0 8.9C10 -4.1 34 -1.1 43 6.9C30 20.9 14 21.9 0 8.9L0 8.9Z" fill="#FF9AA1" />
      </g>
    </g>
  </svg>
);
