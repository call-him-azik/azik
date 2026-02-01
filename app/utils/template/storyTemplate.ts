// utils/templates/storyGenerator.ts
import { baseStyles } from './storyStyles'

interface StoryTemplateOptions {
  elementHtml: string;
  dynamicStyles?: string;
}

export const storyHtmlTemplate = ({ elementHtml, dynamicStyles = '' }: StoryTemplateOptions): string => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
        <style>
          ${baseStyles}
          ${dynamicStyles}
        </style>
      </head>
      <body>
        <svg style="position: absolute; width: 0; height: 0;" aria-hidden="true">
          <defs>
            <filter id="rough-edge-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="5" seed="1" result="noise"/>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G"/>
            </filter>
          </defs>
        </svg>
        
        ${elementHtml}
      </body>
    </html>
  `;
}