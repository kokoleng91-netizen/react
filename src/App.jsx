import { useState, useEffect } from "react";
// import { useState } from "react";
import { Menu, X } from "lucide-react";

const Portfolio = () => {
  const [open, setOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-gray-200 scroll-smooth p-5">
      <div className="navbar bg-green-800 w-[90%] mx-auto rounded-[30px] text-white text-xl px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo (left) */}
          <a href="#" className="font-bold text-2xl">
            Koemleng
          </a>

          {/* Middle Menu (desktop only) */}
          <ul className="hidden lg:flex gap-10 justify-center flex-1">
            <li><a className="hover:underline hover:text-gray-300" href="#home">Home</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#service">Service</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#about">About</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#projects">Projects</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#blogs">Blogs</a></li>
            {/* <li><a className="hover:underline hover:text-gray-300" href="#achievement">Achievement</a></li> */}
          </ul>

          {/* Contact button (desktop) */}
          <a
            className="hidden lg:flex hover:text-black bg-gray-400 px-4 py-2 rounded-[20px] items-center justify-center"
            href="#contact"
          >
            Contact Me
          </a>

          {/* Hamburger Button (mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white focus:outline-none"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <ul className="flex flex-col gap-4 pb-4 lg:hidden text-center">
            <li><a className="hover:underline hover:text-gray-300" href="#home">Home</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#service">Service</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#about">About</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#projects">Projects</a></li>
            <li><a className="hover:underline hover:text-gray-300" href="#blogs">Blogs</a></li>
            {/* <li><a className="hover:underline hover:text-gray-300" href="#achievement">Achievement</a></li> */}
            <li>
              <a
                className="hover:text-black bg-gray-400 px-4 py-2 rounded-[20px] flex items-center justify-center"
                href="#contact"
              >
                Contact Me
              </a>
            </li>
          </ul>
        )}
      </div>
      <div id="home" className="Home flex flex-col-reverse md:flex-row items-center p-6 md:p-[100px] w-[90%] mx-auto justify-evenly">
        {/* Left Section */}
        <div className="left flex flex-col text-center md:text-left">
          {/* Top Badge */}
          <div className="top">
            <h4 className="bg-black text-white rounded-[15px] flex justify-center items-center w-[120px] h-[40px] mx-auto md:mx-0">
              Hello, There!
            </h4>
          </div>

          {/* Name */}
          <div className="mid1 mt-4">
            <h1 className="text-3xl md:text-5xl font-bold">
              I'm <u className="text-orange-500">Koemleng,</u>
            </h1>
          </div>

          {/* Title */}
          <div className="mid2 mt-2">
            <h1 className="text-2xl md:text-5xl font-bold">A Frontend Developer</h1>
          </div>

          {/* About */}
          <div className="mid3 py-5 max-w-xl mx-auto md:mx-0">
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              I am a passionate frontend developer with experience <br className="hidden md:block" />
              in creating dynamic and responsive web applications. <br className="hidden md:block" />
              I love turning ideas into reality using code.
            </p>
          </div>

          {/* Buttons */}
          <div className="bottom flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-green-800 text-white px-6 py-3 rounded-[30px] hover:bg-green-600">
              Hire Me
            </button>
            <button className="bg-gray-300 text-black px-6 py-3 rounded-[30px] hover:bg-gray-400">
              Download CV
            </button>
          </div>
        </div>

        {/* Right Section (Image) */}
        <div className="right mb-8 md:mb-0 md:ml-10 flex justify-center">
          <img
            src="https://i.postimg.cc/c1hnFwJZ/pro.jpg"
            className="h-[250px] md:h-[300px] rounded-2xl shadow-lg"
            alt="profile"
          />
        </div>
      </div>

      <marquee className="bg-yellow-500 h-[40px] flex justify-center items-center text-xl font-bold p-3" behavior="" direction="right">App Design ⭐ Website Design ⭐ Front End ⭐ Back End ⭐ Photo Shop ⭐ Coding</marquee>

      <div id="service" className="Service py-10">
        {/* Section Title */}
        <h1 className="text-3xl font-bold text-center">My Services</h1>

        {/* Top Header */}
        <div className="top w-[90%] m-auto text-xl md:text-3xl flex flex-col md:flex-row justify-between items-center mt-6">
          {/* Left */}
          <div className="flex gap-2 mb-4 md:mb-0">
            <h1 className="text-orange-500 font-bold">Services |</h1>
            <h1 className="font-bold">Provide</h1>
          </div>

          {/* Right */}
          <button
            className="text-[16px] bg-green-900 rounded-[35px] text-white w-40 flex justify-center items-center p-2 hover:bg-green-700 transition"
            type="button"
          >
            View All Service
          </button>
        </div>

        {/* Bottom Cards */}
        <div className="bottom w-[90%] m-auto mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <div className="p-5 bg-gray-300 rounded-[20px] shadow-lg hover:scale-105 transition">
            <div className="top bg-white opacity-70 w-16 h-16 flex items-center justify-center rounded-full">
              <i className="fa-brands fa-apple text-4xl text-black"></i>
            </div>
            <h1 className="text-2xl font-bold py-3">App Design</h1>
            <p className="text-gray-600 text-sm md:text-base">
              I approach each project with a unique perspective, ensuring that the design is tailored to the specific needs and goals of the client.
            </p>
            <button
              className="text-[16px] bg-green-900 rounded-[35px] text-white w-40 flex justify-center items-center p-2 mt-5 hover:bg-green-700 transition"
              type="button"
            >
              Read More
            </button>
          </div>

          {/* Service Card 2 */}
          <div className="p-5 bg-gray-300 rounded-[20px] shadow-lg hover:scale-105 transition">
            <div className="top bg-white opacity-70 w-16 h-16 flex items-center justify-center rounded-full">
              <i className="fa-solid fa-blender-phone text-4xl text-black"></i>
            </div>
            <h1 className="text-2xl font-bold py-3">Application Design</h1>
            <p className="text-gray-600 text-sm md:text-base">
              I approach each project with a unique perspective, ensuring that the design is tailored to the specific needs and goals of the client.
            </p>
            <button
              className="text-[16px] bg-green-900 rounded-[35px] text-white w-40 flex justify-center items-center p-2 mt-5 hover:bg-green-700 transition"
              type="button"
            >
              Read More
            </button>
          </div>

          {/* Service Card 3 */}
          <div className="p-5 bg-gray-300 rounded-[20px] shadow-lg hover:scale-105 transition">
            <div className="top bg-white opacity-70 w-16 h-16 flex items-center justify-center rounded-full">
              <i className="fa-brands fa-webflow text-4xl text-black"></i>
            </div>
            <h1 className="text-2xl font-bold py-3">Website Design</h1>
            <p className="text-gray-600 text-sm md:text-base">
              I approach each project with a unique perspective, ensuring that the design is tailored to the specific needs and goals of the client.
            </p>
            <button
              className="text-[16px] bg-green-900 rounded-[35px] text-white w-40 flex justify-center items-center p-2 mt-5 hover:bg-green-700 transition"
              type="button"
            >
              Read More
            </button>
          </div>
        </div>
      </div>

      <div id="about" className="aboutme w-full mx-auto">
        {/* Top Section */}
        <div className="top bg-gradient-to-b from-green-800 to-green-900 text-white p-10 flex flex-col md:flex-row items-center gap-10 min-h-[500px] justify-center">
          {/* Left Image */}
          <div className="left flex justify-center md:w-1/3">
            <img
              className="w-[250px] md:w-[300px] rounded-2xl shadow-lg"
              src="https://i.postimg.cc/43R0Br8Y/men1-copy.jpg"
              alt="profile"
            />
          </div>

          {/* Right Text */}
          <div className="right md:w-1/2 text-center md:text-left">
            <h1 className="text-3xl font-bold mb-4">About Me</h1>
            <h1 className="text-3xl font-bold mb-4">
              Who is <u className="text-orange-500">Srun Koemleng?</u>
            </h1>
            <p className="mb-4 text-gray-200 leading-relaxed">
              I am Koemleng, a passionate frontend developer with experience in
              creating dynamic and responsive web applications. I love turning ideas
              into reality using code. My expertise includes HTML, CSS, JavaScript,
              and popular frameworks like React. I am dedicated to delivering
              high-quality work and continuously improving my skills to stay updated
              with the latest industry trends.
            </p>
            <button className="bg-gray-300 text-black px-6 py-3 rounded-[30px] hover:bg-gray-400 transition">
              Read More
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom w-full bg-white py-10">
          {/* Text */}
          <div className="top text-center mb-8">
            <p className="font-bold">My favorite Tools</p>
            <h1 className="text-2xl text-orange-700">
              <i>Exploring the Tools</i>
            </h1>
            <h1 className="text-2xl font-bold">Behind My Designs</h1>
          </div>

          {/* Tools Icons */}
          <div className="tools w-[90%] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-items-center">
            <div className="flex flex-col items-center bg-gray-300 w-20 h-30 rounded-[20px] justify-center shadow hover:scale-110 transition">
              <i className="fa-brands fa-figma text-4xl text-black"></i>
              <h1 className="font-bold">50%</h1>
            </div>
            <div className="flex flex-col items-center bg-gray-300 w-20 h-30 rounded-[20px] justify-center shadow hover:scale-110 transition">
              <i className="fa-brands fa-react text-4xl text-blue-500"></i>
              <h1 className="font-bold">70%</h1>
            </div>
            <div className="flex flex-col items-center bg-gray-300 w-20 h-30 rounded-[20px] justify-center shadow hover:scale-110 transition">
              <i className="fa-brands fa-js text-4xl text-yellow-500"></i>
              <h1 className="font-bold">60%</h1>
            </div>
            <div className="flex flex-col items-center bg-gray-300 w-20 h-30 rounded-[20px] justify-center shadow hover:scale-110 transition">
              <i className="fa-brands fa-html5 text-4xl text-orange-600"></i>
              <h1 className="font-bold">95%</h1>
            </div>
            <div className="flex flex-col items-center bg-gray-300 w-20 h-30 rounded-[20px] justify-center shadow hover:scale-110 transition">
              <i className="fa-brands fa-css3-alt text-4xl text-blue-600"></i>
              <h1 className="font-bold">90%</h1>
            </div>
            <div className="flex flex-col items-center bg-gray-300 w-20 h-30 rounded-[20px] justify-center shadow hover:scale-110 transition">
              <i className="fa-brands fa-git-alt text-4xl text-red-500"></i>
              <h1 className="font-bold">80%</h1>
            </div>
          </div>
        </div>
      </div>

      <div id="projects" className="project p-5">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center">My Project</h1>

        {/* Header Row */}
        <div className="top w-[90%] m-auto text-xl md:text-3xl flex flex-col md:flex-row justify-between items-center mt-6">
          {/* Left */}
          <div className="flex gap-2 mb-4 md:mb-0">
            <h1 className="text-orange-500 font-bold">My Latest |</h1>
            <h1 className="font-bold">Project</h1>
          </div>

          {/* Right */}
          <button
            className="text-[16px] bg-green-900 rounded-[35px] text-white w-40 flex justify-center items-center p-2 hover:bg-green-700 transition"
            type="button"
          >
            View All Project
          </button>
        </div>

        {/* Projects Grid */}
        <div className="bottom bg-white mt-5 p-10 w-[95%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition">
              <img
                src="https://scontent.fpnh5-6.fna.fbcdn.net/v/t1.15752-9/539260847_753707104117218_3676817119788497016_n.png?stp=dst-png_p851x315&_nc_cat=103&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeHjwZKuu-Vt6cVAg0wAUnUvZpAgcwpJb9hmkCBzCklv2Hx-N5yLedTSB8NXxtiKc4d9dvf89cNG0Jpj3XoplJ-h&_nc_ohc=b1bBUF_JtugQ7kNvwG8UID5&_nc_oc=AdnYNyEptcRuW7pJNFzUQNPCijzq6x4hMGCwL9KB1j-4egYSUh0oIYL8QLZX7zqjl1g&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.fpnh5-6.fna&oh=03_Q7cD3QE0t7oHUCMljr9gk_qgpDdHynbmuPvGtTbfP5Ar-vFFDQ&oe=68E9DF6F"
                alt="Project 1"
                className="w-full h-60 object-cover"
              />
            </div>

            {/* Project 2 */}
            <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition">
              <img
                src="https://scontent.fpnh5-3.fna.fbcdn.net/v/t1.15752-9/536022996_798712085826969_9120925858438628580_n.png?stp=dst-png_s843x403&_nc_cat=104&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeFuIFeWsDpu9xVYEe6z-YnlmBUYZ9wpNGOYFRhn3Ck0Y06vgzA7llBSCraFyYKH-dn-6f-KQBeHBTKyl_B_Ld63&_nc_ohc=730O2-amHxMQ7kNvwGLdPyi&_nc_oc=AdniBoinieJ37SaJB6dZRrXipBSzIrOPUhQ3hP3YEUwKPXqhHlbqybu_BLxkp3MgXc0&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.fpnh5-3.fna&oh=03_Q7cD3QHA5UU5SLFt1jLW5cOZtRkWmfHUoerDjP_1JtD7HlqxxQ&oe=68E9D8C3"
                alt="Project 2"
                className="w-full h-60 object-cover"
              />
            </div>

            {/* Project 3 */}
            <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition">
              <img
                src="https://scontent.fpnh5-1.fna.fbcdn.net/v/t1.15752-9/535733893_1295809085233190_2255903796789868271_n.png?stp=dst-png_p526x395&_nc_cat=105&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeFuzTbAbgv1eHMRZPQ1zYkDQGQE_LlLcwVAZAT8uUtzBcMzf2_2GJZ6Am7eSeCyKHvJAdtJ0yAoR_o8mpHhvHJJ&_nc_ohc=bqchVD4F5QQQ7kNvwFDXys_&_nc_oc=Adn11h4abrcEI1-xfwCJY41AcyEalRMZV94-PPyGWv6Dz6W7IIDC5H4dTTb2ZY9OgGo&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.fpnh5-1.fna&oh=03_Q7cD3QHCSXyRNuseg4yaoJqcJmhqT4TdxJO5WfjIIrzaMuSXDw&oe=68E9BD0E"
                alt="Project 3"
                className="w-full h-60 object-cover"
              />
            </div>

            {/* Project 4 */}
            <div className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition">
              <img
                src="https://scontent.fpnh5-4.fna.fbcdn.net/v/t1.15752-9/530519118_746903964990421_4261280729989331372_n.png?stp=dst-png_p526x395&_nc_cat=101&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeEKwGVmI0eNxfNYhFlOBgcocPPZnBxDBnVw89mcHEMGdSUDZHv_ZtnISYW09ljqTUibfeI5K0lp4SZq6MM2j26F&_nc_ohc=5ebdTmRVwCIQ7kNvwHgmrkc&_nc_oc=Adlo7t5k3dAhcWIuxBDHA11v7lbyxtas33ewGlBEXYSTFXjIu356lj5ZdI2bqs6OBsk&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.fpnh5-4.fna&oh=03_Q7cD3QGrc4vyLGkeru1uYZJ3xWA_ZWHBc4InCWpzmS9B3Y3HPQ&oe=68E9DDA2"
                alt="Project 4"
                className="w-full h-60 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="education w-full bg-white p-10 mt-10">
        {/* Top Title */}
        <div className="top text-center mb-8">
          <p className="font-bold">Education & Work</p>
          <h1 className="text-2xl text-orange-700">
            <i>My Academic and</i>
          </h1>
          <h1 className="text-2xl font-bold">Professional Journey</h1>
        </div>

        {/* Bottom Grid */}
        <div className="bottom grid grid-cols-1 md:grid-cols-2 gap-8 w-[90%] mx-auto">
          {/* Education Card */}
          <div className="bg-gray-300 rounded-3xl shadow-lg p-5 hover:scale-105 transition">
            <div className="top flex items-center gap-5 mb-5">
              <div className="edu w-14 h-14 bg-orange-700 rounded-full flex justify-center items-center">
                <i className="fa-solid fa-graduation-cap text-white text-2xl"></i>
              </div>
              <h1 className="font-bold text-2xl">Education</h1>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              <div className="flex gap-5">
                <div className="line border-l-4 border-orange-700"></div>
                <div>
                  <p>2012 - 2024</p>
                  <h1 className="text-xl font-bold">Peamro HighSchool</h1>
                  <p>Pass BACII</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="line border-l-4 border-orange-700"></div>
                <div>
                  <p>2010 - 2012</p>
                  <h1 className="text-xl font-bold">Kindergarten</h1>
                  <p>Go to Grade 1</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="line border-l-4 border-orange-700"></div>
                <div>
                  <p>2007 - 2008</p>
                  <h1 className="text-xl font-bold">Birth</h1>
                  <p>Baby</p>
                </div>
              </div>
            </div>
          </div>

          {/* Work Card */}
          <div className="bg-gray-300 rounded-3xl shadow-lg p-5 hover:scale-105 transition">
            <div className="top flex items-center gap-5 mb-5">
              <div className="edu w-14 h-14 bg-orange-700 rounded-full flex justify-center items-center">
                <i className="fa-solid fa-briefcase text-white text-2xl"></i>
              </div>
              <h1 className="font-bold text-2xl">Work</h1>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              <div className="flex gap-5">
                <div className="line border-l-4 border-orange-700"></div>
                <div>
                  <p>2022 - Present</p>
                  <h1 className="text-xl font-bold">Frontend Developer</h1>
                  <p>Building modern websites</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="line border-l-4 border-orange-700"></div>
                <div>
                  <p>2020 - 2022</p>
                  <h1 className="text-xl font-bold">Internship</h1>
                  <p>Worked on small projects</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="line border-l-4 border-orange-700"></div>
                <div>
                  <p>2018 - 2020</p>
                  <h1 className="text-xl font-bold">Freelance</h1>
                  <p>Learning & experimenting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="blogs" className="blog bg-green-800 w-full py-20">
        <h1 className="text-3xl font-bold text-center text-white">
          My <i className="text-orange-500">Pricing Model</i>
        </h1>

        <div className="bottom flex flex-wrap justify-center w-[90%] mx-auto gap-8 mt-10">
          {/* Hourly */}
          <div className="bg-green-700 p-5 w-[300px] rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="top bg-green-800 rounded-t-3xl p-8 text-white text-center">
              <p className="text-lg">Hourly</p>
              <h1 className="text-4xl font-bold">$20</h1>
            </div>
            <div className="middle p-5 text-white space-y-2">
              <p>- Affordable for everyone</p>
              <p>- Flexible packages</p>
              <p>- High value & quality</p>
              <p>- No hidden fees</p>
              <p>- Discounts available</p>
              <p>- Secure payment</p>
              <p>- Custom pricing</p>
              <p>- Great results</p>
            </div>
          </div>

          {/* Monthly */}
          <div className="bg-orange-500 p-5 w-[300px] rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="top bg-green-800 rounded-t-3xl p-8 text-white text-center">
              <p className="text-lg">Monthly</p>
              <h1 className="text-4xl font-bold">$1200</h1>
            </div>
            <div className="middle p-5 text-white space-y-2">
              <p>- Affordable for everyone</p>
              <p>- Flexible packages</p>
              <p>- High value & quality</p>
              <p>- No hidden fees</p>
              <p>- Discounts available</p>
              <p>- Secure payment</p>
              <p>- Custom pricing</p>
              <p>- Great results</p>
            </div>
          </div>

          {/* Quarterly */}
          <div className="bg-green-700 p-5 w-[300px] rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300">
            <div className="top bg-green-800 rounded-t-3xl p-8 text-white text-center">
              <p className="text-lg">Quarterly</p>
              <h1 className="text-4xl font-bold">$1500</h1>
            </div>
            <div className="middle p-5 text-white space-y-2">
              <p>- Affordable for everyone</p>
              <p>- Flexible packages</p>
              <p>- High value & quality</p>
              <p>- No hidden fees</p>
              <p>- Discounts available</p>
              <p>- Secure payment</p>
              <p>- Custom pricing</p>
              <p>- Great results</p>
            </div>
          </div>
        </div>
      </div>

      <div id="contact" className="contact w-full bg-white py-20 px-10">
        <div className="container mx-auto flex flex-col md:flex-row gap-10">
          {/* Left Side Info */}
          <div className="left md:w-1/2 space-y-6">
            <h4 className="text-sm text-gray-500">— Contact Us</h4>
            <h1 className="text-3xl font-bold">
              Let’s Talk for{" "}
              <span className="text-orange-500">Your Next Projects</span>
            </h1>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>

            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <p className="text-gray-700">096 942 5656</p>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <p className="text-gray-700">kokoleng91@gmail.com</p>
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <a href="https://t.me/@leng777"><i className="fa-brands fa-telegram"></i></a>
                </div>
                <p className="text-gray-700"><a href="https://t.me/@leng777">@Srun Koemleng (SW13)</a></p>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <p className="text-gray-700">Chomkadoung, Street3, 79A, Phnom Penh</p>
              </div>
            </div>

          </div>

          {/* Right Side Form */}
          <div id="contact" className="right md:w-1/2 bg-gray-50 p-8 rounded-2xl shadow-lg">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name *"
                className="border p-3 rounded-lg"
                required
              />
              <input
                type="email"
                placeholder="Email *"
                className="border p-3 rounded-lg"
                required
              />
              <input
                type="text"
                placeholder="Phone *"
                className="border p-3 rounded-lg"
                required
              />
              <select className="border p-3 rounded-lg">
                <option>I’m Interested in *</option>
                <option>Web Development</option>
                <option>UI/UX Design</option>
                <option>Mobile App</option>
              </select>
              <select className="border p-3 rounded-lg">
                <option>Budget Range (USD) *</option>
                <option>$100 - $500</option>
                <option>$500 - $2000</option>
                <option>$2000+</option>
              </select>
              <select className="border p-3 rounded-lg">
                <option>Country *</option>
                <option>USA</option>
                <option>Cambodia</option>
                <option>Other</option>
              </select>
              <textarea
                placeholder="Your Message *"
                className="border p-3 rounded-lg md:col-span-2"
                rows="5"
                required
              ></textarea>
              <button className="bg-green-800 text-white px-6 py-3 rounded-full hover:bg-green-600 transition md:col-span-2 flex items-center justify-center gap-2">
                Submit <i className="fa-solid fa-plus"></i>
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-yellow-500">
        <div className="max-w-6xl mx-auto px-5 py-10">
          <h2 className="text-2xl font-bold mb-8 text-center md:text-left">
            Let’s <span className="text-yellow-500">Connect</span> there
          </h2>

          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Left Section */}
            <div className="left text-center md:text-left">
              <p className="font-bold mb-2">Srun Koemleng.</p>
              <p className="text-gray-600 text-sm">
                We’d love to hear from you! Whether you have a question, a project idea,
                or just want to connect, our team is ready to assist you every step of the way.
              </p>
              <div className="flex justify-center md:justify-start gap-3 mt-3 text-yellow-500 text-lg">
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-behance"></i>
                <i className="fab fa-youtube"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-instagram"></i>
              </div>
            </div>

            {/* Navigation */}
            <div className="navigation text-center md:text-left">
              <p className="font-bold mb-2 text-yellow-500">Navigation</p>
              <ul className="space-y-1 text-gray-700">
                <li>Home</li>
                <li>Services</li>
                <li>About</li>
                <li>Projects</li>
                <li>Blogs</li>
                <li>FAQs</li>
              </ul>
            </div>

            {/* Contact */}
            <div className="contact text-center md:text-left">
              <p className="font-bold mb-2 text-yellow-500">Contact</p>
              <ul className="space-y-1 text-gray-700">
                <li>096 942 5656</li>
                <li>www.koemleng.com</li>
                <li>kokoleng91@gmail.com</li>
                <li>Chomkadoung, Street3, 79A, Phnom Penh</li>
              </ul>
            </div>

            {/* Subscribe */}
            <div className="subscribe text-center md:text-left">
              <p className="font-bold mb-2 text-yellow-500">
                Get the latest information
              </p>
              <div className="flex justify-center md:justify-start">
                <input
                  type="email"
                  placeholder="Email address"
                  className="border border-gray-300 px-3 py-2 rounded-l-md focus:outline-none w-2/3"
                />
                <button className="bg-yellow-500 text-white px-4 rounded-r-md">
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="bg-green-800 text-white text-sm py-3 px-5 flex flex-col md:flex-row justify-between text-center md:text-left gap-2">
          <p>Copyright © 2024 Olivia. All Rights Reserved.</p>
          <p>User Terms & Conditions | Privacy Policy</p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-50 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-opacity duration-300"
        >
          ↑ Top
        </button>
      )}
    </div>
  );
};

export default Portfolio;
