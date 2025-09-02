'use client'
import { createSvgIcon } from '@mui/material/utils';

export default createSvgIcon(
    <svg width="28px" height="28px" viewBox="0 0 28 28" version="1.1" xmlns="http://www.w3.org/2000/svg"
        href="http://www.w3.org/1999/xlink">
        <defs>
            <filter x="-20.0%" y="-23.1%" width="140.0%" height="146.2%" filterUnits="objectBoundingBox" id="PenSvgIcon-01">
                <feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
                <feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
                <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
                <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.30231097 0" type="matrix"
                    in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
                <feMerge>
                    <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                    <feMergeNode in="SourceGraphic"></feMergeNode>
                </feMerge>
            </filter>
        </defs>
        <g id="PenSvgIcon-02" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <g id="PenSvgIcon-03" transform="translate(-757, -482)" fill="#DFDFDF">
                <g id="PenSvgIcon-04" transform="translate(121, 263)">
                    <g id="PenSvgIcon-05" transform="translate(552, 194)">
                        <g id="PenSvgIcon-06" filter="url(#filter-1)" transform="translate(88.6667, 30.8333)">
                            <path
                                d="M6.9685,11.9970902 L3.5,12.8335902 L4.33416667,9.36042353 L13.2265,0.455256867 C13.8693333,-0.1899098 15.106,-0.1374098 15.778,0.536923533 C16.0976667,0.855423533 16.2983333,1.3080902 16.3298333,1.7735902 C16.3625,2.2810902 16.1921667,2.7605902 15.8596667,3.09192353 L6.9685,11.9970902 Z M6.3385,10.8712569 L14.9811667,2.21342353 C15.0605,2.1340902 15.1001667,2.0045902 15.0908333,1.85525687 C15.0791667,1.68725687 15.008,1.52392353 14.9006667,1.41542353 C14.784,1.29642353 14.5973333,1.2240902 14.4176667,1.2240902 C14.3406667,1.2240902 14.1995,1.2380902 14.1038333,1.33375687 L5.45883333,9.99042353 L5.18116667,11.1477569 L6.3385,10.8712569 Z M17.5,14.5833333 C17.5,14.9053333 17.2223333,15.1666667 16.8805,15.1666667 L0.6195,15.1666667 C0.277666667,15.1666667 0,14.9053333 0,14.5833333 C0,14.2613333 0.277666667,14 0.6195,14 L16.8805,14 C17.2223333,14 17.5,14.2613333 17.5,14.5833333 Z"
                                id="PenSvgIcon-07"></path>
                        </g>
                    </g>
                </g>
            </g>
        </g>
    </svg>,
    'Pen',
)
