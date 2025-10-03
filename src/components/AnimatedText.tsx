import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(GSAPSplitText, useGSAP);

export interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number; // Stagger delay between characters/words (in ms)
  animationDelay?: number; // Delay before entire animation starts (in ms)
  duration?: number;
  ease?: string;
  splitType?: 'chars' | 'words' | 'lines';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  textAlign?: React.CSSProperties['textAlign'];
  onAnimationComplete?: () => void;
  trigger?: number; // Trigger for re-animation
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  delay = 50,
  animationDelay = 0,
  duration = 0.8,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 50, rotationX: 90 },
  to = { opacity: 1, y: 0, rotationX: 0 },
  tag = 'p',
  textAlign = 'left',
  onAnimationComplete,
  trigger
}) => {
  const [elementRef, setElementRef] = useState<HTMLElement | null>(null);
  const [fontsLoaded, setFontsLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (document.fonts.status === 'loaded') {
      setFontsLoaded(true);
    } else {
      document.fonts.ready.then(() => {
        setFontsLoaded(true);
      });
    }
  }, []);

  useGSAP(
    () => {
      if (!elementRef || !text || !fontsLoaded) return;

      // Small delay to ensure DOM is updated with new text
      setTimeout(() => {
        if (!elementRef) return;

        const el = elementRef;
        console.log('AnimatedText processing:', text, 'element text content:', el.textContent);

        // Clean up previous split text instance
        if ((el as HTMLElement & { _splitTextInstance?: GSAPSplitText })._splitTextInstance) {
          try {
            (el as HTMLElement & { _splitTextInstance?: GSAPSplitText })._splitTextInstance?.revert();
          } catch {
            // Ignore cleanup errors
          }
        }

        // Create new split text instance
        const splitInstance = new GSAPSplitText(el, {
          type: 'words',
          linesClass: 'split-line',
          wordsClass: 'split-word',
          charsClass: 'split-char'
        });

        // If we want character animation, manually split each word into characters
        if (splitType === 'chars') {
          const allChars: Element[] = [];

          splitInstance.words.forEach((word: Element) => {
            const wordEl = word as HTMLElement;
            const wordText = wordEl.textContent || '';

            // Clear the word content
            wordEl.innerHTML = '';
            wordEl.style.display = 'inline-block';
            wordEl.style.whiteSpace = 'nowrap';
            wordEl.style.verticalAlign = 'top';

            // Create character spans within the word
            wordText.split('').forEach((char) => {
              const charSpan = document.createElement('span');
              charSpan.textContent = char === ' ' ? '\u00A0' : char; // Use non-breaking space
              charSpan.className = 'split-char';
              charSpan.style.display = 'inline-block';
              charSpan.style.position = 'relative';
              wordEl.appendChild(charSpan);
              allChars.push(charSpan);
            });
          });

          // Override the chars array with our custom chars
          (splitInstance as unknown as { chars: Element[] }).chars = allChars;
        }

        // Store instance for cleanup
        (el as HTMLElement & { _splitTextInstance?: GSAPSplitText })._splitTextInstance = splitInstance;

        // Get targets based on split type
        let targets: Element[] = [];
        if (splitType === 'chars' && splitInstance.chars) {
          targets = splitInstance.chars;
        } else if (splitType === 'words' && splitInstance.words) {
          targets = splitInstance.words;
        } else if (splitType === 'lines' && splitInstance.lines) {
          targets = splitInstance.lines;
        }

        if (targets.length === 0) return;

        // Set initial state
        gsap.set(targets, from);

        // Animate in
        gsap.to(targets, {
          ...to,
          duration,
          ease,
          delay: animationDelay / 1000,
          stagger: delay / 1000,
          onComplete: onAnimationComplete,
          willChange: 'transform, opacity',
          force3D: true
        });
      }, 10); // 10ms delay to ensure DOM updates

      return () => {
        if (!elementRef) return;
        try {
          const instance = (elementRef as HTMLElement & { _splitTextInstance?: GSAPSplitText })._splitTextInstance;
          if (instance) {
            instance.revert();
          }
        } catch {
          // Ignore cleanup errors
        }
        (elementRef as HTMLElement & { _splitTextInstance?: GSAPSplitText })._splitTextInstance = undefined;
      };
    },
    {
      dependencies: [
        elementRef,
        text,
        delay,
        animationDelay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        fontsLoaded,
        trigger
      ],
      scope: { current: elementRef }
    }
  );

  const style: React.CSSProperties = {
    textAlign,
    wordWrap: 'break-word',
    overflowWrap: 'break-word',
    wordBreak: 'normal',
    whiteSpace: 'normal',
    willChange: 'transform, opacity',
    display: 'inline-block'
  };

  const classes = `split-parent overflow-hidden ${className}`;

  // Create refs for different element types
  const callbackRef = (element: HTMLElement | null) => setElementRef(element);

  // Render the appropriate element directly with the ref
  switch (tag) {
    case 'h1':
      return <h1 ref={callbackRef} className={classes} style={style}>{text}</h1>;
    case 'h2':
      return <h2 ref={callbackRef} className={classes} style={style}>{text}</h2>;
    case 'h3':
      return <h3 ref={callbackRef} className={classes} style={style}>{text}</h3>;
    case 'h4':
      return <h4 ref={callbackRef} className={classes} style={style}>{text}</h4>;
    case 'h5':
      return <h5 ref={callbackRef} className={classes} style={style}>{text}</h5>;
    case 'h6':
      return <h6 ref={callbackRef} className={classes} style={style}>{text}</h6>;
    case 'span':
      return <span ref={callbackRef} className={classes} style={style}>{text}</span>;
    default:
      return <p ref={callbackRef} className={classes} style={style}>{text}</p>;
  }
};

export default AnimatedText;