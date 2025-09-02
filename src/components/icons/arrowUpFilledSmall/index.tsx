
'use client'
import { createSvgIcon } from '@mui/material/utils';

export default createSvgIcon(
    <svg width="18px" height="18px" viewBox="0 0 18 18" version="1.1" xmlns="http://www.w3.org/2000/svg"
        href="http://www.w3.org/1999/xlink">

        <defs>
            <polygon id="path-1-arrowUpFilledSmall"
                points="225.171516 107.267767 232.171516 107.267767 225.171516 114.267767"></polygon>
            <filter x="-50.0%" y="-50.0%" width="214.3%" height="214.3%" filterUnits="objectBoundingBox"
                id="filter-2-arrowUpFilledSmall">
                <feOffset dx="1" dy="1" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
                <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
                <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
                <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.0748197115 0" type="matrix"
                    in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
                <feOffset dx="-1" dy="-1" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
                <feGaussianBlur stdDeviation="0.5" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
                <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
                <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.5 0" type="matrix" in="shadowBlurOuter2"
                    result="shadowMatrixOuter2"></feColorMatrix>
                <feMerge>
                    <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                    <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                </feMerge>
            </filter>
        </defs>
        <g id="arrowUpFilledSmall-00" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <g id="arrowUpFilledSmall-01" transform="translate(-560, -1522)">
                <g id="arrowUpFilledSmall-02" transform="translate(116, 1357)">
                    <g id="arrowUpFilledSmall-03" transform="translate(224, 63)">
                        <g id="arrowUpFilledSmall-04"
                            transform="translate(228.6715, 110.7678) rotate(-315) translate(-228.6715, -110.7678)">
                            <use fill="black" fillOpacity="1" filter="url(#filter-2-arrowUpFilledSmall)"
                                href="#path-1-arrowUpFilledSmall">
                            </use>
                            <use fillOpacity="1" fill="currentColor" fillRule="evenodd" href="#path-1-arrowUpFilledSmall">
                            </use>
                        </g>
                    </g>
                </g>
            </g>
        </g>
    </svg>,
    'ArrowUpFilledSmall',
)
