
export interface Certification {
  id: number;
  title: string;
  organization: string;
  category: string;
  date?: string;
  image: string;
  credentialUrl?: string;
  description: string;
}

export const certifications: Certification[] = [
  
  {
    id: 1,
    title: "Certificate of Participation – 5-Day Free Bootcamp",
    organization: "DevTown",
    category: "Bootcamp Participation",
    image: "/certificates/devtown.png",
    description:
      "Participated in DevTown's 5-Day Free Bootcamp focused on building a Flipkart-inspired project and exploring practical development skills for career preparation."
  },

  {
    id: 2,
    title: "Data Science & Machine Learning",
    organization: "Simsoft Technologies",
    category: "Internship",
    image: "/certificates/data-science.png",
    description:
      "Gained knowledge of data science and machine learning concepts, data analysis techniques and practical applications."
  },
  {
    id: 3,
    title: "Fundamentals of Accelerated Computing with CUDA C/C++",
    organization: "NVIDIA",
    category: "Technical Certification",
    image: "/certificates/nvidia-cuda.png",
    description:
      "Completed NVIDIA training covering accelerated computing fundamentals, GPU computing and parallel programming with CUDA C/C++."
  },
  {
    id: 4,
    title: "C++ Programming Internship",
    organization: "SANICON WEB HOSTING PVT. LTD.",
    category: "Internship",
    image: "/certificates/cpp-internship.png",
    description:
      "Completed a C++ programming internship focused on programming fundamentals, object-oriented programming, problem-solving and practical coding."
  },

];
