document.addEventListener("DOMContentLoaded", () => {
    const leaves = ["🌸", "🍁", "🌸"];

    function createLeaf() {
        const leaf = document.createElement("div");
        leaf.className = "leaf";
        leaf.textContent = leaves[Math.floor(Math.random() * leaves.length)];

        leaf.style.left = Math.random() * 100 + "vw";
        leaf.style.animationDuration = 8 + Math.random() * 6 + "s";

        document.body.appendChild(leaf);

        setTimeout(() => {
            leaf.remove();
        }, 14000);
    }

    setInterval(createLeaf, 1300);
});