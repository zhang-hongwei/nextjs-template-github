
'use client'
import { createSvgIcon } from '@mui/material/utils';

export default createSvgIcon(
    <svg width="11px" height="11px" viewBox="0 0 11 11" version="1.1" xmlns="http://www.w3.org/2000/svg"
        href="http://www.w3.org/1999/xlink">
        <defs>
            <polygon id="path-1-arrowRightFilledSmall"
                points="1.44974747 71.3835777 8.44974747 71.3835777 1.44974747 78.3835777"></polygon>
            <filter x="-7.1%" y="-7.1%" width="114.3%" height="114.3%" filterUnits="objectBoundingBox"
                id="filter-2-arrowRightFilledSmall">
                <feGaussianBlur stdDeviation="0.5" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
                <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
                <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1"
                    result="shadowInnerInner1"></feComposite>
                <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.797749126 0" type="matrix"
                    in="shadowInnerInner1"></feColorMatrix>
            </filter>
        </defs>
        <g id="arrowRightFilledSmall-00" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <g id="arrowRightFilledSmall-01" transform="translate(-274, -1706)">
                <g id="arrowRightFilledSmall-02" transform="translate(116, 1357)">
                    <g id="arrowRightFilledSmall-03" transform="translate(0, 203)">
                        <g id="arrowRightFilledSmall-04" transform="translate(30, 77)">
                            <g id="arrowRightFilledSmall-05" transform="translate(128.818, 0)">
                                <g id="arrowRightFilledSmall-06"
                                    transform="translate(4.9497, 74.8836) rotate(-225) translate(-4.9497, -74.8836)">
                                    <use fill="#646478" fillRule="evenodd" href="#path-1-arrowRightFilledSmall"></use>
                                    <use fill="black" fillOpacity="1" filter="url(#filter-2-arrowRightFilledSmall)"
                                        href="#path-1-arrowRightFilledSmall"></use>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </g>
    </svg>,
    'ArrowRightFilledSmall',
)
