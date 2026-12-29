import React from 'react';
import {
  SiHtml5, SiCss3, SiJavascript, SiReact, SiNextdotjs, SiVuedotjs, SiTailwindcss,
  SiNodedotjs, SiPython, SiDjango, SiFlask, SiExpress, SiMongodb, SiMysql,
  SiWordpress, SiShopify, SiPhp, SiHubspot, SiGraphql, SiElementor,
  SiAwsamplify, SiAmazonaws, SiDocker, SiVercel, SiMicrosoftazure, SiLinux, SiGithub
} from 'react-icons/si';
import salesmessage from '../assets/salesmessage.png';
import './Profile.css';

const stack = [
  {
    title: 'Frontend',
    tools: [
      ['React', SiReact, '#60dafb'],
      ['Next.js', SiNextdotjs],
      ['Vue.js', SiVuedotjs, '#42b883'],
      ['JavaScript', SiJavascript, '#f7df1e'],
      ['Tailwind CSS', SiTailwindcss, '#38bdf8'],
      ['HTML5', SiHtml5, '#ff6738'],
      ['CSS3', SiCss3, '#419cff']
    ]
  },
  {
    title: 'Backend & data',
    tools: [
      ['Node.js', SiNodedotjs, '#82c95b'],
      ['Express', SiExpress],
      ['Python', SiPython, '#60a5fa'],
      ['Django', SiDjango, '#46cc91'],
      ['Flask', SiFlask],
      ['MongoDB', SiMongodb, '#54bc59'],
      ['MySQL', SiMysql, '#51b4df']
    ]
  },
  {
    title: 'CMS & integrations',
    tools: [
      ['WordPress', SiWordpress, '#50abe0'],
      ['Shopify', SiShopify, '#95bf47'],
      ['Elementor', SiElementor, '#ff80b7'],
      ['PHP', SiPhp, '#a4abeb'],
      ['HubSpot', SiHubspot, '#ff7a59'],
      ['Salesmessage', null],
      ['GraphQL', SiGraphql, '#ec55b8']
    ]
  },
  {
    title: 'Cloud & DevOps',
    tools: [
      ['AWS Amplify', SiAwsamplify, '#ffac38'],
      ['AWS', SiAmazonaws, '#ff9900'],
      ['Vercel', SiVercel],
      ['Azure', SiMicrosoftazure, '#46aaff'],
      ['Docker', SiDocker, '#2496ed'],
      ['Linux', SiLinux, '#ffd04a'],
      ['GitHub', SiGithub]
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="profile-section" aria-labelledby="stack-heading">
      <h2 className="profile-title" id="stack-heading">Tech stack<span>.</span></h2>
      <div className="stack-grid">
        {stack.map(({ title, tools }) => (
          <div key={title} className="stack-group">
            <h3>{title}</h3>
            <ul>
              {tools.map(([name, Icon, color]) => (
                <li key={name}>
                  {Icon ? <Icon color={color} aria-hidden="true" /> : <img src={salesmessage} alt="" />}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
