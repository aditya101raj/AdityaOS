const paths={
Projects:'<path fill="#ffb931" d="M2 7h2V5h9v2h3v2h13v18H2z"/><path fill="#fffbe8" d="M5 10h21v11H5z"/><path fill="#ffda56" d="M2 13h28l-2 14H2z"/><path stroke="#fff1a0" d="M4 15h22"/>',
Skills:'<path fill="#ac84f9" d="M2 6h28v21H2z"/><path fill="#faf7ff" d="M2 6h28v6H2z"/><path fill="none" d="M11 16l-4 4 4 3m10-7 4 4-4 3m-3-9-4 11M5 9h2m2 0h2"/>',
Resume:'<path fill="#fffdf6" d="M6 2h14l6 6v22H6z"/><path fill="#b0c7ff" d="M19 2v7h7"/><path d="M10 16h12m-12 4h12m-12 4h8" fill="none"/><path stroke="#e55739" d="M10 9h6m-6 3h6"/>',
Terminal:'<path fill="#27263b" d="M2 5h28v23H2z"/><path fill="#d5d2ea" d="M2 5h28v6H2z"/><path d="M6 8h2m2 0h2"/><path stroke="#83ff9f" fill="none" d="M7 15l5 4-5 4m8 0h8"/>',
Contact:'<path fill="#ff946b" d="M2 8h28v19H2z"/><path fill="#ffd9c2" d="M2 27l14-12 14 12z"/><path fill="#fff4df" d="M2 8l14 12L30 8z"/>',
'Ask AI':'<path fill="#b698fd" d="M16 3l3 9 9 4-9 3-3 10-4-10-9-3 9-4z"/><path fill="#ffe45c" d="M26 1l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>',
'About me':'<path fill="#ff974d" d="M5 3h22v21H5z"/><path fill="#222434" d="M8 6h16v13H8z"/><path stroke="#fff" d="M13 9v4m6-4v4m-6 2h6"/><path fill="#faf8ee" d="M5 25h22l3 4H2z"/>',
Start:'<path fill="#ff8753" d="M2 2h12v12H2z"/><path fill="#a997ff" d="M18 2h12v12H18z"/><path fill="#8edba3" d="M2 18h12v12H2z"/><path fill="#ffda54" d="M18 18h12v12H18z"/>'
}
function icon(n){return '<svg class="icon" aria-hidden="true" viewBox="0 0 32 32" stroke="#1c1a29" stroke-width="2" shape-rendering="crispEdges">'+paths[n]+'</svg>'}
