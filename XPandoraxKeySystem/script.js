const linkvertiseLinks = [
    'https://direct-link.net/1460083/3UFORoPYPMpc',
    'https://direct-link.net/1460083/xiATgXfMdPZE',
    'https://link-center.net/1460083/0uooB03to6ZS',
    'https://link-target.net/1460083/N2wdEXspV2or'
];

document.getElementById('getKeyBtn').addEventListener('click', function() {
    const randomIndex = Math.floor(Math.random() * linkvertiseLinks.length);
    const selectedLink = linkvertiseLinks[randomIndex];
    window.location.href = selectedLink;
});
