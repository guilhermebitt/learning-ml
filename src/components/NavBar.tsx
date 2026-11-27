const items = [
    { path: "/simple-perceptron", label: "Simple Perceptron" },
];

const activeStyle = "bg-gray-700";

function NavBar() {
    return (
        <nav className="flex h-screen flex-col justify-between pl-3 pr-1 py-5">
            <ul className="flex flex-col gap-2">
                {items.map((item) => {
                    const active = window.location.pathname === item.path;
                    return (
                        <li key={item.path}>
                            <a
                                href={item.path}
                                className={`block rounded px-3 py-2 text-white text-xl hover:bg-gray-700 ${active ? activeStyle : ""}`}
                            >
                                {item.label}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </nav>
    );
}

export default NavBar;