// Common body-header
const mainHeader = document.createElement("header");
mainHeader.innerHTML = `
    <nav>
        <!-- Mobile format -->
        <details>
            <summary>Research</summary>
            <ul>
                <li><a href="/index.html">Home</a></li>
                <li><a href="/research.html">Research</a></li>
                <li><a href="/warehouse.html">Warehouse</a></li>
                <li><a href="/photoblog.html">Portfolio</a></li>
                <li><a href="/about.html">About me</a></li>
            </ul>
        </details>

        <!-- Desktop format -->
        <div id="nav">
            <ul>
                <li><a href="/index.html">Home</a></li>
                <li><a href="/research.html">Research</a></li>
                <li><a href="/warehouse.html">Warehouse</a></li>
                <li><a href="/photoblog.html">Portfolio</a></li>
                <li><a href="/about.html">About me</a></li>
            </ul>
        </div>
    </nav>
`;

document.body.prepend(mainHeader);

// Trim indentation from html in <pre> tag
document.querySelectorAll('pre').forEach(pre => {
    const lines = pre.textContent.split('\n');

    // Removes empty lines from beginning and ending
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();

    // Min indentation
    const indent = Math.min(
        ...lines.filter(line => line.trim()).map(line => line.match(/^\s*/)[0].length)
    );

    pre.textContent = lines.map(line => line.slice(indent)).join('\n');
});
