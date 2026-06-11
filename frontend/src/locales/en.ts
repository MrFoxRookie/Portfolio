import newsExplorerImage from "../assets/Images/projects/news-explorer.jpeg";
import tripleEspressoImage from "../assets/Images/projects/triple-espresso.png";
import aroundTheWorldImage from "../assets/Images/projects/around-the-world.jpeg";

export const en = {
  header: { subtitle: "Full-Stack Web Developer" },
  navbar: {
    home: "Home",
    about: "About",
    contact: "Contact",
    projects: "Projects",
  },

  // home: {
  //   profession: "Full Stack Web Developer",
  //   title: "Hi, I'm Zahid. I design and build modern web applications.",
  //   firstSubtitle:
  //     "I'm a full-stack web developer from Mexico, currently based in Mérida, Yucatán. I'm passionate about transforming ideas into real and functional applications.",
  //   secondSubtitle:
  //     "If you're a business looking to improve your digital presence or a recruiter interested in my profile, I'd be more than happy to connect with you.",
  //   firstContactText: "I Need a Website",
  //   secondContactText: "I'm Looking to Hire",
  // },
  about: {
    title: "About Me",

    firstParagraph: `I enjoy challenges and technology. I consider myself a detail-oriented person, which allows me to create innovative solutions that put my skills to the test.

Thanks to my experience in commerce, I also have customer service skills, which I consider help me identify their needs and develop solutions tailored to them.`,

    // secondParagraph: `Thanks to my experience as a merchant, I consider myself a responsible and observant person when it comes to understanding users' needs, which motivates me to continue learning and developing solutions that reflect my skills and commitment in every project I participate in.`,
  },
  contact: {
    title: "Contact",
    firstParagraph: `Do you have a proposal, collaboration opportunity, or question?
  I'm open to new opportunities.`,
    secondParagraph: "Let's create something together!",
    opportunitiesText: "Open to new opportunities",
    locationText: "Merida, Yucatan",
  },
  projects: {
    grid: {
      newsExplorer: {
        image: "../../assets/images/projects/news-explorer.jpeg",
        text: `News Explorer App is a news search application that provides access to a wide variety of news sources and information channels. Ideal for those who enjoy staying informed through different media outlets and perspectives from around the world.`,
        keywords: [
          "React",
          "Node.js",
          "Express",
          "MySQL",
          "REST API",
          "Responsive Design",
          "MVC",
        ],
      },
      aroundTheWorld: {
        text: `Interactive social media-style platform. Around the World is an intuitive space that allows users to share and discover some of the world’s most iconic and fascinating places.`,
        keywords: ["React", "Node.js", "Express", "MongoDB", "BEM", "REST API"],
      },
      tripleEspresso: {
        text: `Static website for a coffee business. Triple Espresso is a cozy space that I used as practice to apply positioning techniques and color harmonization principles, giving the page a vibrant and visually appealing design for users.`,
        keywords: [
          "HTML",
          "CSS",
          "Responsive Design",
          "Flexbox",
          "Figma",
          "BEM",
        ],
      },
    },
  },
  projectDetail: {
    newsExplorer: {
      image: newsExplorerImage,
      title: "News Explorer App",
      firstParagraph: `Full-stack project developed with React and Node.js. News Explorer App integrates various modern technologies to provide a news search and management platform, allowing users to explore information from international sources in an unbiased way through an external API.`,
      secondParagraph: `The application incorporates an authentication and data storage system that allows users to create accounts, save articles of interest, and later access their personalized content. Additionally, it uses a MySQL database to manage user information and stored articles.`,
      githubLink: "https://github.com/MrFoxRookie/News-Explorer-App",
      liveLink: "https://news-explorer-app-three.vercel.app/",
    },
    aroundTheWorld: {
      image: aroundTheWorldImage,
      title: "Around the World",
      text: "Full-stack project developed during my web development training. The application allows users to register, log in, and manage their profile, as well as dynamically create, view, and delete cards to share content with other users.",
      firstParagraph:
        "Around the World is a full-stack project built with HTML, CSS, and JavaScript for the frontend, and Node.js, Express, and MongoDB for the backend. The application includes JWT-based authentication and user registration, allowing users to manage their profiles and dynamically create, delete, and interact with cards, creating a platform for sharing content with other users.",
      secondParagraph:
        "The project features secure authentication using JWT, profile management functionalities, dynamic card creation and deletion, and full backend integration with Node.js, Express, and MongoDB. The application is designed to support user interaction through shared content while maintaining a scalable and organized architecture.",
    },
    tripleEspresso: {
      image: tripleEspressoImage,
      title: "Triple Espresso",

      firstParagraph: `This project showcases a website for the coffee shop "Triple Espresso," designed to present information about the business while also allowing users to make reservations. The website was built using HTML and CSS to create both its structure and visual design, incorporating several features to improve user experience and functionality.`,

      secondParagraph: `The project includes navigation links that allow users to move smoothly between sections of the page, embedded third-party videos using iframes to display recipes that may interest visitors, reservation forms that collect user information for booking purposes, and links to Triple Espresso's social media platforms.`,

      githubLink: "https://github.com/MrFoxRookie/web_project_coffeeshop",
      liveLink: "https://mrfoxrookie.github.io/web_project_coffeeshop/",
    },
  },
  footer: {
    thanks: "Thanks for visiting my portfolio",
    text: "Zahid Tejeda Amaro. All rights reserved.",
  },
};
