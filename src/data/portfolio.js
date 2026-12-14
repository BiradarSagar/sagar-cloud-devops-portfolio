export const profile = {
  name: 'Sagar Biradar',
  role: 'Aspiring Cloud & DevOps Engineer',
  location: 'Bangalore, India',
  github: 'https://github.com/BiradarSagar',
  dockerHub: 'https://hub.docker.com/u/saguinfra',
  linkedin: 'https://www.linkedin.com/in/sagar-biradar-a91b9325a',
  email: 'sagarbiradar117@gmail.com',
}

export const skillGroups = [
  { title: 'Cloud · AWS', subtitle: 'Cloud infrastructure & services', skills: ['Amazon Web Services (AWS)', 'EC2 · Elastic Compute Cloud', 'IAM · Identity and Access Management', 'S3 · Simple Storage Service', 'VPC · Virtual Private Cloud', 'EBS · Elastic Block Store', 'RDS · Relational Database Service', 'Route 53 · DNS', 'ELB · Elastic Load Balancing', 'Auto Scaling', 'CloudWatch'] },
  { title: 'DevOps & Automation', subtitle: 'Build, ship and automate', skills: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'Terraform', 'Ansible'] },
  { title: 'Systems & Scripting', subtitle: 'Operating systems and command line', skills: ['Linux · RHEL-based', 'Rocky Linux', 'Windows', 'Bash Scripting', 'Python · Basics', 'SQL · Basics'] },
  { title: 'Observability & Networking', subtitle: 'Visibility and connectivity', skills: ['Prometheus', 'Grafana', 'IP Addressing', 'DNS', 'DHCP', 'SSH', 'HTTP / HTTPS', 'Subnetting'] },
  { title: 'Version Control', subtitle: 'Collaborative development', skills: ['Git', 'GitHub', 'GitLab'] },
]

export const projects = [
  {
    number: '01',
    title: 'Linux Multi-Tier Employee Management',
    category: 'Linux · System Administration',
    description: 'Designed and deployed a multi-tier employee management application on Rocky Linux. Nginx handles incoming web traffic, Gunicorn serves the Flask application, and MariaDB provides persistent relational storage.',
    stack: ['Rocky Linux', 'Nginx', 'Python Flask', 'Gunicorn', 'MariaDB', 'SELinux', 'Firewalld'],
    url: 'https://github.com/BiradarSagar/linux-multi-tier-employee-management',
    visual: 'linux',
    details: ['Nginx reverse proxy', 'Gunicorn application service', 'MariaDB data layer', 'SELinux and firewall configuration'],
  },
  {
    number: '02',
    title: 'Dockerized Task Management Application',
    category: 'Containers · Multi-service application',
    description: 'Built a task management application using a multi-container architecture. Nginx, Flask and MySQL run as separate services connected through Docker Compose, with persistent database storage.',
    stack: ['Docker', 'Docker Compose', 'Nginx', 'Flask', 'MySQL'],
    url: 'https://github.com/BiradarSagar/docker-nginx-mysql-webapp',
    visual: 'docker',
    details: ['Multi-container Compose setup', 'Service-to-service networking', 'Persistent database volume', 'Task create and update workflow'],
  },
]

export const learning = [
  'Cloud & DevOps practical training',
  'AWS hands-on labs and infrastructure fundamentals',
  'Linux administration on Rocky Linux',
  'Docker and containerization',
  'CI/CD automation with GitHub Actions and Jenkins',
  'Kubernetes fundamentals and practical labs',
  'Monitoring and observability with Prometheus and Grafana',
]
