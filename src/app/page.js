import fs from "fs/promises";
import path from "path";

async function getBlogs() {
  const basePath = path.join(process.cwd(), "src/app/content");
  const blogs = await fs.readdir(basePath);

  return blogs;
}

export default async function Home() {
  const blogs = await getBlogs();
  return (
    <>
      <h1>My blogs</h1>
      {blogs.map((blog, index) => (
        <div key={index} className="text-gray-100">
          {blog}
        </div>
      ))}
    </>
  );
}
