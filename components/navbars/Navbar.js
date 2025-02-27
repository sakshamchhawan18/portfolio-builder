import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="p-4 bg-blue-600 text-white flex justify-between">
      <h1 className="text-xl font-bold">Portfolio Builder</h1>
      <div className="flex space-x-4">
        <Link href="/">Home</Link>
        <Link href="/templates">Templates</Link>
        <Link href="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
};

export default Navbar;
