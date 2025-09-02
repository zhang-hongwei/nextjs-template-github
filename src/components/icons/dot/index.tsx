'use client'
import { createSvgIcon } from '@mui/material/utils';

export default createSvgIcon(
    <svg width="16px" height="17px" viewBox="0 0 16 17" version="1.1" xmlns="http://www.w3.org/2000/svg"
        href="http://www.w3.org/1999/xlink">
        <defs>
            <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1-dot-0">
                <stop stopColor="#D4D4D4" offset="0%"></stop>
                <stop stopColor="#F7F7F7" offset="100%"></stop>
            </linearGradient>
            <rect id="path-2-dot-0" x="0" y="0" width="8" height="8" rx="4"></rect>
            <filter x="-87.5%" y="-62.5%" width="275.0%" height="275.0%" filterUnits="objectBoundingBox" id="filter-3">
                <feOffset dx="0" dy="2" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
                <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
                <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
                <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.203097684 0" type="matrix"
                    in="shadowBlurOuter1"></feColorMatrix>
            </filter>
        </defs>
        <g id="dot-00" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <g id="dot-01" transform="translate(-2359, -1701)">
                <g id="dot-02" transform="translate(2190, 1357)">
                    <g id="dot-03" transform="translate(0, 203)">
                        <g id="dot-04" transform="translate(168, 66)">
                            <g id="dot-05" transform="translate(5, 79.4248)">
                                <g id="dot-06" transform="translate(4, 4) rotate(-270) translate(-4, -4)">
                                    <use fill="black" fillOpacity="1" filter="url(#filter-3)" href="#path-2-dot-0"></use>
                                    <rect stroke="#FFFFFF" strokeWidth="1" strokeLinejoin="round"
                                        fill="url(#linearGradient-1-dot-0)" fillRule="evenodd" x="0.5" y="0.5" width="7"
                                        height="7" rx="3.5"></rect>
                                </g>
                                <line x1="2.5" y1="4.07519094" x2="5.5" y2="4.07519094" id="dot-07" stroke="#FFFFFF"
                                    strokeLinecap="square"></line>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </g>
    </svg>,
    'Detail',
)
