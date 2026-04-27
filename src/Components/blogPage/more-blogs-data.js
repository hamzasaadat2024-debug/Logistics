import blog2 from "../../assets/blog-2.jpg";
import blog3 from "../../assets/blog-3.jpg";
import blog4 from "../../assets/blog-4.jpg";

const sharedSections = [
  {
    heading: "Navigating Complex Regulations",
    text: "Solar panels and wind turbines harness free, renewable resources—sunlight and wind. Over time, this significantly reduces your energy expenses, offering long-term savings.",
  },
  {
    heading: "Delays in Transit",
    text: "Shipping delays can disrupt supply chains and impact customer satisfaction. These delays can arise from weather conditions, port congestion, or unforeseen events like strikes.",
    solution:
      "Solution: Build flexibility into your timelines and maintain strong communication with carriers. Advanced tracking systems also help monitor shipments in real time, allowing you to anticipate and mitigate potential delays.",
  },
  {
    heading: "Damage or Loss of Goods",
    text: "Handling and transporting goods across long distances increases the risk of damage or loss, especially for fragile or perishable items.",
    solution:
      "Solution: Invest in high-quality packaging and work with reliable carriers. Insurance coverage for goods in transit is also crucial to safeguard your financial interests.",
  },
];

const endingSections = [
  {
    heading: "Limited Visibility and Tracking",
    text: "Not knowing the status of your shipment can lead to customer dissatisfaction and operational inefficiencies.",
    solution:
      "Solution: Leverage advanced tracking technologies like GPS and IoT-enabled devices. These tools provide real-time updates on shipment location, estimated delivery times, and potential delays.",
  },
  {
    quote:
      "The Shift To Renewable Energy Is Not Just About Saving The Planet—It’s About Empowering Communities, Driving Innovation, And Securing A Sustainable Future For All.",
  },
  {
    heading: "Final Thoughts",
    text: "Overcoming challenges in global shipping requires a proactive approach and a well-thought-out strategy. By understanding the obstacles and adopting innovative solutions, businesses can streamline their logistics operations and deliver a seamless shipping experience in an ever-evolving global market, adaptability and collaboration are the keys to success.",
  },
];

export const moreBlogsData = [
  {
    id: "reliable-partner",
    title: "The Advantages of Working with a Reliable Partner",
    detailTitle: "The Advantages of Working with a Reliable Partner",
    author: "ABARGAAM Team",
    image: blog2,
    detailImage: blog2,
    subtitle: "Reliable Partner",
    content: [
      ...sharedSections,
      { image: blog2 },
      ...endingSections,
    ],
  },
  {
    id: "cargo-tracking-management",
    title: "Tips for Efficient Cargo Tracking and Management",
    detailTitle: "Tips for Efficient Cargo Tracking and Management",
    author: "harry luws",
    image: blog3,
    detailImage: blog3,
    subtitle: "Cargo Tracking",
    content: [
      ...sharedSections,
      { image: blog3 },
      ...endingSections,
    ],
  },
  {
    id: "future-transport-logistics",
    title: "Innovations Shaping the Future of Transport and Logistics",
    detailTitle: "Innovations Shaping the Future of Transport and Logistics",
    author: "Juna Smith",
    image: blog4,
    detailImage: blog4,
    subtitle: "Transport and Logistics",
    content: [
      ...sharedSections,
      { image: blog4 },
      ...endingSections,
    ],
  },
];