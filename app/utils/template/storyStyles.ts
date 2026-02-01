export const baseStyles = `
    * {
              font-family: 'Montserrat', sans-serif;
              font-optical-sizing: auto;
              font-style: normal;
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              background: #020202;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              padding: 0;
              margin: 0;
            }

            .story-container {
              width: 480px !important;
              background: #202020;
              border-radius: 3rem;
              padding: 3rem 0;
              display: flex;
              flex-direction: column;
              gap: 2rem;
              position: relative;
              filter: url(#rough-edge-filter);
            }

            .l-header-effect {
              font-weight: 900;
              line-height: 1;
              text-transform: uppercase;
              color: black;
              -webkit-text-stroke: 12px white;
              paint-order: stroke fill;
            }

            .text-6xl {
              font-size: 3.75rem;
              line-height: 1;
            }

            .px-12 {
              padding-left: 3rem;
              padding-right: 3rem;
            }

            .text-center {
              text-align: center;
            }

            .text-3xl {
              font-size: 1.875rem;
              line-height: 2.25rem;
            }

            .font-bold {
              font-weight: 700;
            }

            .uppercase {
              text-transform: uppercase;
            }

            .inline-block {
              display: inline-block;
            }

            .p-4 {
              padding: 1rem;
            }

            .bg-white {
              background-color: white;
            }

            .text-black {
              color: black;
            }

            .self-start {
              align-self: flex-start;
            }

            .rotate-2 {
              transform: rotate(2deg);
            }

            .text-zinc-500 {
              color: rgb(113, 113, 122);
            }

            .text-2xl {
              font-size: 1.5rem;
              line-height: 2rem;
            }

            .font-mono {
              font-family: ui-monospace, monospace;
            }

            .mt-4 {
              margin-top: 1rem;
            }

            .text-white {
              color: white;
            }

            .text-4xl {
              font-size: 2.25rem;
              line-height: 2.5rem;
            }

            .relative {
              position: relative;
            }

            .z-10 {
              z-index: 10;
            }

            .flex {
              display: flex;
            }

            .flex-col {
              flex-direction: column;
            }

            .gap-8 {
              gap: 2rem;
            }

            .justify-center {
              justify-content: center;
            }

            .h-full {
              height: 100%;
            }

            .w-full {
              width: 100%;
            }

            .absolute {
              position: absolute;
            }

            .inset-0 {
              inset: 0;
            }

            .opacity-20 {
              opacity: 0.2;
            }

            .pointer-events-none {
              pointer-events: none;
            }

            .mix-blend-overlay {
              mix-blend-mode: overlay;
            }

            .rounded-3rem {
              border-radius: 3rem;
            }
`;
