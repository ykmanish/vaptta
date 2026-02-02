'use client'
import { useState, useEffect } from 'react';
import {
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Download,
  Eye,
  Info,
  BarChart3,
  FileText,
  Award,
  Trophy,
  Home,
  BookOpen,
  Brain,
  Timer,
  Target,
  Zap,
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  X,
  Check,
  AlertTriangle,
  Users,
  Lock,
  Key,
  Star,
  TrendingUp,
  Coffee,
  Search,
  Globe,
  Network,
  Bug,
  Layout
} from 'lucide-react';

const test1Questions = [
    // Page 2: Information Security Overview
    {
      id: 1,
      question: "What is the risk for an organization without security policies and appropriate security rules?",
      options: [
        "Low risk with minimal impact",
        "Moderate risk with some vulnerabilities",
        "At great risk with insecure confidential information",
        "No risk as security policies are optional"
      ],
      correctAnswer: 2,
      explanation: "According to the PDF, an organization without security policies and appropriate security rules is at great risk, and confidential information and data are not secure in the absence of these policies."
    },
    {
      id: 2,
      question: "How do well-defined security policies and procedures help an organization?",
      options: [
        "They increase operational costs significantly",
        "They help protect assets from unauthorized access and disclosures",
        "They slow down business operations",
        "They are only required for regulatory compliance"
      ],
      correctAnswer: 1,
      explanation: "Well-defined security policies and procedures help in protecting the assets of an organization from unauthorized access and disclosures."
    },
    
    // Page 3: eBay Data Breach
    {
      id: 3,
      question: "In the 2014 eBay data breach, approximately how many customers were affected?",
      options: [
        "1.45 million",
        "14.5 million",
        "145 million",
        "1.45 billion"
      ],
      correctAnswer: 2,
      explanation: "eBay announced a massive data breach in 2014 affecting approximately 145 million customers."
    },
    {
      id: 4,
      question: "What information was compromised in the eBay data breach?",
      options: [
        "Only email addresses",
        "Only encrypted passwords",
        "Customers' names, encrypted passwords, email addresses, postal addresses, contact numbers, and dates of birth",
        "Credit card information and social security numbers"
      ],
      correctAnswer: 2,
      explanation: "The eBay data breach compromised customers' names, encrypted passwords, email addresses, postal addresses, contact numbers, and dates of birth."
    },
    {
      id: 5,
      question: "How did hackers gain access in the eBay data breach?",
      options: [
        "Direct SQL injection on the main server",
        "Physical theft of servers",
        "Compromising a small number of employee credentials via phishing",
        "Zero-day vulnerability in eBay's mobile app"
      ],
      correctAnswer: 2,
      explanation: "Hackers compromised a small number of employee credentials via phishing between February and March 2014."
    },
    
    // Page 4: Google Play Hack
    {
      id: 6,
      question: "Who was responsible for hacking Google Play twice?",
      options: [
        "Anonymous group",
        "Chinese state-sponsored hackers",
        "Ibrahim Balic (Turkish Hacker)",
        "Russian cybercriminals"
      ],
      correctAnswer: 2,
      explanation: "Ibrahim Balic, a Turkish hacker, hacked Google Play twice and also claimed responsibility for the Apple Developer site attack."
    },
    {
      id: 7,
      question: "How did Ibrahim Balic test the vulnerability in Google Play?",
      options: [
        "By purchasing apps from the store",
        "By testing vulnerabilities in Google's Developer Console",
        "By social engineering Google employees",
        "By DDoS attacks"
      ],
      correctAnswer: 1,
      explanation: "He tested vulnerabilities in Google's Developer Console and found a flaw in the Android Operating System."
    },
    
    // Page 5: Home Depot Data Breach
    {
      id: 8,
      question: "What was the initial entry point in the Home Depot data breach?",
      options: [
        "Direct attack on Home Depot servers",
        "Third-party vendor login credentials",
        "SQL injection on the website",
        "Physical access to stores"
      ],
      correctAnswer: 1,
      explanation: "Attackers gained access to third-party vendor login credentials and accessed the POS networks."
    },
    {
      id: 9,
      question: "What type of malware was used in the Home Depot breach after accessing the corporate network?",
      options: [
        "Ransomware",
        "Memory Scrapping Malware",
        "Spyware",
        "Adware"
      ],
      correctAnswer: 1,
      explanation: "After accessing the corporate network, Memory Scrapping Malware was released to attack the Point of Sale terminals."
    },
    
    // Page 6: Essential Terminology - Hack Value, Zero-Day, Vulnerability
    {
      id: 10,
      question: "What does 'Hack Value' refer to?",
      options: [
        "The monetary value gained from hacking",
        "A value denoting attractiveness or worthiness of a target",
        "The time taken to hack a system",
        "The cost of hacking tools"
      ],
      correctAnswer: 1,
      explanation: "Hack Value refers to a value that denotes attractiveness, interest or something that is worthy, describing the target's level of attraction to the hacker."
    },
    {
      id: 11,
      question: "What is a 'Zero-Day Attack'?",
      options: [
        "An attack that occurs exactly at midnight",
        "An attack using previously unknown vulnerabilities before patches are available",
        "The first attack attempt by a beginner hacker",
        "An attack with zero consequences"
      ],
      correctAnswer: 1,
      explanation: "Zero-Day Attacks refer to threats and vulnerabilities that can exploit the victim before the developer identifies, addresses, or releases any patch."
    },
    {
      id: 12,
      question: "What is a 'Vulnerability' in information security?",
      options: [
        "A security feature",
        "A strong point in a system",
        "A weak point, loophole, or cause in any system or network",
        "An encryption method"
      ],
      correctAnswer: 2,
      explanation: "Vulnerability refers to a weak point, loophole, or cause in any system or network which can be utilized by attackers as an entry point."
    },
    
    // Page 7: Essential Terminology - Daisy Chaining, Exploit, Doxing
    {
      id: 13,
      question: "What is 'Daisy Chaining'?",
      options: [
        "Connecting multiple devices in series",
        "A sequential process of several hacking attempts using information from previous attempts",
        "A type of network cable",
        "Creating multiple user accounts"
      ],
      correctAnswer: 1,
      explanation: "Daisy Chaining is a sequential process of several hacking attempts to gain access to networks or systems, one after another, using information obtained from previous attempts."
    },
    {
      id: 14,
      question: "What is an 'Exploit'?",
      options: [
        "A security feature",
        "A breach of security through vulnerabilities or hacking techniques",
        "A backup system",
        "An encryption algorithm"
      ],
      correctAnswer: 1,
      explanation: "Exploit is a breach of security of a system through Vulnerabilities, Zero-Day Attacks, or any other hacking techniques."
    },
    {
      id: 15,
      question: "What does 'Doxing' refer to?",
      options: [
        "Encrypting documents",
        "Backing up data",
        "Publishing personal information collected from public sources",
        "Scanning networks"
      ],
      correctAnswer: 2,
      explanation: "Doxing refers to publishing information associated with an individual, collected publicly from social media or other sources."
    },
    
    // Page 8: Essential Terminology - Payload, Bot
    {
      id: 16,
      question: "What is 'Payload' in information security?",
      options: [
        "The size of a data packet",
        "The payment for ransomware",
        "Part of malicious code that causes harmful activities",
        "The weight of a server"
      ],
      correctAnswer: 2,
      explanation: "Payload is a section of malicious code that causes potentially harmful activities such as exploits, opening backdoors, and hijacking."
    },
    {
      id: 17,
      question: "What is a 'Bot' in cybersecurity?",
      options: [
        "A type of hardware device",
        "Software used to control targets remotely and execute predefined tasks",
        "A human operator",
        "A security protocol"
      ],
      correctAnswer: 1,
      explanation: "Bots are software used to control targets remotely and execute predefined tasks, capable of running automated scripts over the internet."
    },
    
    // Page 9-10: Elements of Information Security
    {
      id: 18,
      question: "What does 'Confidentiality' mean in information security?",
      options: [
        "Data accuracy and authenticity",
        "System availability when needed",
        "Only authorized persons can access digital resources",
        "User identification process"
      ],
      correctAnswer: 2,
      explanation: "Confidentiality means that only authorized persons can work with and see an infrastructure's digital resources."
    },
    {
      id: 19,
      question: "What does 'Integrity' ensure in information security?",
      options: [
        "System availability",
        "Information accuracy and protection from unauthorized modification",
        "User authentication",
        "Data encryption"
      ],
      correctAnswer: 1,
      explanation: "Integrity ensures that information is accurate and authentic, and cannot be modified or destroyed without authorization."
    },
    {
      id: 20,
      question: "What is 'Availability' in information security?",
      options: [
        "Data confidentiality",
        "Information accuracy",
        "Users can access information when needed",
        "User authentication"
      ],
      correctAnswer: 2,
      explanation: "Availability ensures that users can access information when they need it, and that systems are functioning properly."
    },
    {
      id: 21,
      question: "What does 'Authenticity' involve?",
      options: [
        "Data backup procedures",
        "Identifying users or devices to grant privileges",
        "Encrypting all communications",
        "Monitoring network traffic"
      ],
      correctAnswer: 1,
      explanation: "Authentication is the process which identifies the user or device to grant privileges, access, and certain rules and policies."
    },
    {
      id: 22,
      question: "What is 'Non-Repudiation'?",
      options: [
        "Denying all access requests",
        "Guaranteeing information transmission between sender and receiver",
        "Preventing data modification",
        "Ensuring system availability"
      ],
      correctAnswer: 1,
      explanation: "Nonrepudiation guarantees information transmission and receiving between sender and receiver via techniques like digital signatures and encryption."
    },
    
    // Page 11: Motives, Goals, and Objectives
    {
      id: 23,
      question: "What are the three main components behind an attacker targeting a system?",
      options: [
        "Money, fame, power",
        "Motive, Method, Vulnerability",
        "Tools, skills, time",
        "Access, control, destruction"
      ],
      correctAnswer: 1,
      explanation: "An attack depends on Motive/Objective, Method used to gain access, and Vulnerability that helps fulfill intentions."
    },
    
    // Page 12: Attack Vectors - Cloud Computing, APT
    {
      id: 24,
      question: "What is an Advanced Persistent Threat (APT)?",
      options: [
        "A quick, one-time attack",
        "A process of continuous information stealing using sophisticated techniques",
        "A basic phishing attempt",
        "A hardware failure"
      ],
      correctAnswer: 1,
      explanation: "APT is the process of stealing information by a continuous process using advanced, sophisticated techniques to exploit vulnerabilities."
    },
    
    // Page 13: Attack Vectors - Viruses, Worms, Insider Attacks
    {
      id: 25,
      question: "What distinguishes worms from viruses?",
      options: [
        "Worms are less harmful",
        "Worms can replicate themselves independently",
        "Viruses spread faster than worms",
        "Worms only affect hardware"
      ],
      correctAnswer: 1,
      explanation: "Unlike viruses, worms are capable of replicating themselves, which makes them spread on a resident system very quickly."
    },
    {
      id: 26,
      question: "What is an 'Insider Attack'?",
      options: [
        "Attack from external hackers",
        "Attack by unauthorized external users",
        "Attack performed by a trusted person within the organization",
        "Automated attack by bots"
      ],
      correctAnswer: 2,
      explanation: "An insider attack is performed on a system within a corporate network by a trusted person who has privileges and authorization."
    },
    
    // Page 14: Mobile Threats
    {
      id: 27,
      question: "Which of these is NOT mentioned as a common threat to mobile devices?",
      options: [
        "Data leakage",
        "Unsecured Wi-Fi",
        "Network Spoofing",
        "Hardware overheating"
      ],
      correctAnswer: 3,
      explanation: "Common mobile threats mentioned: Data leakage, Unsecured Wi-Fi, Network Spoofing, Phishing Attacks, Spyware, Broken Cryptography, Improper Session Handling. Hardware overheating is not mentioned."
    },
    
    // Page 15: Botnets
    {
      id: 28,
      question: "What is a 'Botnet'?",
      options: [
        "A network of physical robots",
        "A combination of robot and network functionality working on repetitive tasks",
        "A type of antivirus software",
        "A secure network protocol"
      ],
      correctAnswer: 1,
      explanation: "Combination of the functionality of Robot and Network develop a continuously working Botnet on a repetitive task."
    },
    
    // Page 16-18: Threat Categories
    {
      id: 29,
      question: "Which of these is a Network Threat?",
      options: [
        "Malware Attacks",
        "Footprinting",
        "Sniffing & Eavesdropping",
        "Buffer Overflow"
      ],
      correctAnswer: 2,
      explanation: "Network Threats include: Information gathering, Sniffing & Eavesdropping, Spoofing, Session hijacking, etc."
    },
    {
      id: 30,
      question: "Which of these is a Host Threat?",
      options: [
        "DNS Poisoning",
        "SQL Injection",
        "Malware Attacks",
        "Cross-site Scripting"
      ],
      correctAnswer: 2,
      explanation: "Host Threats include: Malware Attacks, Footprinting, Password Attacks, Privilege Escalation, etc."
    },
    {
      id: 31,
      question: "Which of these is an Application Threat?",
      options: [
        "Physical Security Threats",
        "Denial-of-Service Attacks",
        "SQL Injection",
        "Network Spoofing"
      ],
      correctAnswer: 2,
      explanation: "Application Threats include: SQL Injection, Buffer Overflow, Cross-site Scripting, Authentication Attacks, etc."
    },
    
    // Page 20-22: Types of Attacks on a System
    {
      id: 32,
      question: "What are 'Misconfiguration Attacks'?",
      options: [
        "Attacks using zero-day vulnerabilities",
        "Attacks exploiting default configurations and credentials",
        "Social engineering attacks",
        "Physical theft of devices"
      ],
      correctAnswer: 1,
      explanation: "Misconfiguration attacks occur when devices are left with default configurations and credentials, allowing unauthorized access."
    },
    {
      id: 33,
      question: "What is 'Information Warfare'?",
      options: [
        "Physical combat over information",
        "Using ICT to gain competitive advantage over opponents",
        "Stealing physical documents",
        "Destroying data centers"
      ],
      correctAnswer: 1,
      explanation: "Information Warfare describes using information and communication technology to gain competitive advantage over opponents."
    },
    
    // Page 23-24: Hacker Types
    {
      id: 34,
      question: "What is a 'White Hat Hacker'?",
      options: [
        "Unauthorized hacker with malicious intent",
        "Authorized hacker working to improve security",
        "Hacker working for personal gain",
        "Beginner hacker"
      ],
      correctAnswer: 1,
      explanation: "White Hat Hackers are authorized hackers who work for organizations to identify security loopholes and improve cybersecurity."
    },
    {
      id: 35,
      question: "What is a 'Black Hat Hacker'?",
      options: [
        "Authorized security professional",
        "Unauthorized hacker with malicious intent, considered criminal",
        "Hacker who only exposes vulnerabilities",
        "Government-employed hacker"
      ],
      correctAnswer: 1,
      explanation: "Black Hat Hackers gain unauthorized access to systems with malicious intent and are considered criminals."
    },
    {
      id: 36,
      question: "What is a 'Gray Hat Hacker'?",
      options: [
        "Always authorized by organizations",
        "Always criminal in actions",
        "Falls between white hat and black hat hackers",
        "Only targets government systems"
      ],
      correctAnswer: 2,
      explanation: "Gray Hat Hackers fall between white hat and black hat hackers, working with both good and bad intentions depending on circumstances."
    },
    
    // Page 25-29: Hacking Phases
    {
      id: 37,
      question: "What is the correct order of hacking phases?",
      options: [
        "Scanning, Reconnaissance, Gaining Access, Maintaining Access, Clearing Tracks",
        "Reconnaissance, Scanning, Gaining Access, Maintaining Access, Clearing Tracks",
        "Gaining Access, Scanning, Reconnaissance, Clearing Tracks, Maintaining Access",
        "Clearing Tracks, Reconnaissance, Scanning, Gaining Access, Maintaining Access"
      ],
      correctAnswer: 1,
      explanation: "The five phases of hacking are: 1. Reconnaissance, 2. Scanning, 3. Gaining Access, 4. Maintaining Access, 5. Clearing Tracks."
    },
    {
      id: 38,
      question: "What happens in the 'Reconnaissance' phase?",
      options: [
        "Direct attack on the target",
        "Cleaning up evidence",
        "Gathering information about the target",
        "Gaining control of the system"
      ],
      correctAnswer: 2,
      explanation: "Reconnaissance is the initial phase where attackers gather information about the target before launching an attack."
    },
    {
      id: 39,
      question: "What is 'Passive Reconnaissance'?",
      options: [
        "Direct interaction with the target",
        "Gathering information without direct target interaction",
        "Active scanning of ports",
        "Social engineering attacks"
      ],
      correctAnswer: 1,
      explanation: "In Passive Reconnaissance, hackers acquire information about the target without directly interacting with it, such as through public or social media searches."
    },
    {
      id: 40,
      question: "What tools are used in the 'Scanning' phase?",
      options: [
        "Password crackers only",
        "Port scanners, network mappers, vulnerability scanners",
        "Only social engineering tools",
        "Physical access tools"
      ],
      correctAnswer: 1,
      explanation: "Scanning tools include dialers, port scanners, network mappers, ping, and vulnerability scanners."
    },
    {
      id: 41,
      question: "What happens in the 'Gaining Access' phase?",
      options: [
        "Information gathering only",
        "Hacker gains control over the system",
        "Cleaning up evidence",
        "Planning the attack"
      ],
      correctAnswer: 1,
      explanation: "This is the phase where the hacker gets control over an operating system, application, or computer network."
    },
    {
      id: 42,
      question: "How do attackers maintain access to compromised systems?",
      options: [
        "By frequently changing passwords",
        "Using Backdoors, Rootkits, or Trojans",
        "Only through physical access",
        "By informing the system owner"
      ],
      correctAnswer: 1,
      explanation: "Attackers use Backdoors, Rootkits, or Trojans to retain ownership and prevent other hackers from taking control."
    },
    {
      id: 43,
      question: "Why is 'Clearing Tracks' important for attackers?",
      options: [
        "To improve system performance",
        "To remain undetected and wipe evidence",
        "To help system administrators",
        "To comply with regulations"
      ],
      correctAnswer: 1,
      explanation: "Clearing tracks allows attackers to continue access, remain undetected, and wipe evidence that indicates their identity."
    },
    
    // Page 30: Security Policies
    {
      id: 44,
      question: "Which security policy has no restrictions on system resource usage?",
      options: [
        "Prudent Policy",
        "Paranoid Policy",
        "Promiscuous Policy",
        "Permissive Policy"
      ],
      correctAnswer: 2,
      explanation: "The promiscuous policy has no restriction on usage of system resources."
    },
    {
      id: 45,
      question: "Which security policy denies everything and limits internet usage?",
      options: [
        "Permissive Policy",
        "Promiscuous Policy",
        "Prudent Policy",
        "Paranoid Policy"
      ],
      correctAnswer: 3,
      explanation: "Paranoid Policy denies everything, limiting internet usage."
    },
    
    // Page 31: Physical Security
    {
      id: 46,
      question: "Why is physical security considered the first layer of protection?",
      options: [
        "It's the cheapest security measure",
        "It protects against theft, damage, and unauthorized physical access",
        "It's required by all regulations",
        "It replaces all other security measures"
      ],
      correctAnswer: 1,
      explanation: "Physical security includes protection against human-made attacks like theft and damage, as well as environmental impacts."
    },
    
    // Page 32: Incident Management
    {
      id: 47,
      question: "What is 'Incident Response Management'?",
      options: [
        "Preventing all incidents from occurring",
        "Procedure for handling incidents that occur",
        "Only documenting incidents",
        "Ignoring minor incidents"
      ],
      correctAnswer: 1,
      explanation: "Incident Response Management is the procedure and method of handling an incident that occurs, including remediation actions."
    },
    
    // Page 33-38: Vulnerability Assessment
    {
      id: 48,
      question: "What is the purpose of vulnerability assessment?",
      options: [
        "To guarantee 100% security",
        "To identify weaknesses and threats to a system",
        "To replace all security measures",
        "To speed up system performance"
      ],
      correctAnswer: 1,
      explanation: "Vulnerability assessment examines system abilities to withstand threats, identifies weaknesses, and estimates security requirements."
    },
    {
      id: 49,
      question: "What is the first phase in Network Vulnerability Assessment?",
      options: [
        "Identification",
        "Analysis",
        "Acquisition",
        "Evaluation"
      ],
      correctAnswer: 2,
      explanation: "The first phase is Acquisition, which involves reviewing previously identified vulnerabilities, laws, and procedures."
    },
    {
      id: 50,
      question: "What happens in the 'Identification' phase of vulnerability assessment?",
      options: [
        "Generating final reports",
        "Interacting with stakeholders to gather technical information",
        "Evaluating security controls",
        "Analyzing collected data"
      ],
      correctAnswer: 1,
      explanation: "In the Identification phase, there's interaction with customers, employees, and administrators to gather technical information."
    },
    
    // Page 39-42: Penetration Testing
    {
      id: 51,
      question: "What is 'Penetration Testing'?",
      options: [
        "Unauthorized hacking for personal gain",
        "Hacking with permission to evaluate security",
        "Only scanning for vulnerabilities",
        "Installing security patches"
      ],
      correctAnswer: 1,
      explanation: "Penetration testing is hacking a system with permission from the owner to evaluate security components."
    },
    {
      id: 52,
      question: "In which type of penetration testing does the tester have no prior knowledge of the system?",
      options: [
        "White Box",
        "Gray Box",
        "Black Box",
        "Red Box"
      ],
      correctAnswer: 2,
      explanation: "Black Box testing involves no prior knowledge of the system or target information."
    },
    {
      id: 53,
      question: "What are the three phases of penetration testing?",
      options: [
        "Planning, Execution, Review",
        "Pre-Attack, Attack, Post-Attack",
        "Scanning, Exploiting, Reporting",
        "Reconnaissance, Access, Cover-up"
      ],
      correctAnswer: 1,
      explanation: "Penetration testing is a three-phase process: 1. Pre-Attack Phase, 2. Attack Phase, 3. Post-Attack Phase."
    },
    {
      id: 54,
      question: "Which of these is NOT mentioned as an industry-leading penetration testing methodology?",
      options: [
        "OWASP",
        "OSSTMM",
        "ISO 27001",
        "EC-Council LPT Methodology"
      ],
      correctAnswer: 2,
      explanation: "Mentioned methodologies: OWASP, OSSTMM, ISAF, EC-Council LPT Methodology. ISO 27001 is a standard, not specifically a testing methodology."
    }
  ];

const test2Questions =[
  {
    "id": 1,
    "question": "What is Footprinting in cybersecurity?",
    "options": [
      "The process of attacking a target system",
      "The collection of every possible information regarding the target and target network",
      "The final phase of hacking where tracks are cleared",
      "The process of installing malware on a system"
    ],
    "correctAnswer": 1,
    "explanation": "Footprinting is defined as the collection of every possible information regarding the target and target network.",
    "category": "Footprinting Basics",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "How does footprinting help attackers?",
    "options": [
      "By directly compromising systems",
      "By identifying different possible ways to enter into the target network",
      "By encrypting stolen data",
      "By creating backdoors in systems"
    ],
    "correctAnswer": 1,
    "explanation": "This collection of information helps in identifying different possible ways to enter into the target network.",
    "category": "Footprinting Basics",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "What are the sources of information in footprinting?",
    "options": [
      "Only classified government databases",
      "Only direct network attacks",
      "Publicly available personal information and sensitive information from secret sources",
      "Only social engineering attacks"
    ],
    "correctAnswer": 2,
    "explanation": "Information may be gathered through publicly available personal information and sensitive information from any secret source.",
    "category": "Footprinting Basics",
    "difficulty": "Easy"
  },
  {
    "id": 4,
    "question": "What are the major objectives of Footprinting?",
    "options": [
      "To install malware and create backdoors",
      "To know security posture, reduce focus area, identify vulnerabilities, and draw network map",
      "To directly attack systems and steal data",
      "To encrypt data and demand ransom"
    ],
    correctAnswer: 1,
    "explanation": "The major objectives are: 1. To know security posture, 2. To reduce focus area, 3. Identify vulnerabilities, 4. Draw network map.",
    "category": "Footprinting Objectives",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "Why is it relatively easy to gather information about organizations?",
    "options": [
      "Because all systems have default passwords",
      "Because internet, social media, and official websites contain much information about users",
      "Because hackers have unlimited resources",
      "Because security systems are inherently weak"
    ],
    correctAnswer: 1,
    "explanation": "It is not a big deal to get information regarding anyone as the internet, social media, official websites and other resources have much information about their users.",
    "category": "Footprinting Techniques",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "Which of the following is NOT mentioned as a footprinting technique?",
    "options": [
      "Footprinting through Search Engines",
      "Footprinting through Social Engineering",
      "Footprinting through Physical Theft",
      "Footprinting through WHOIS"
    ],
    correctAnswer: 2,
    "explanation": "The mentioned techniques include: Footprinting through Search Engines, Advance Google Hacking, Social Networking Sites, Websites, Email, Competitive Intelligence, WHOIS, DNS, Network, and Social Engineering.",
    "category": "Footprinting Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "What is the most basic and responsive option for footprinting?",
    "options": [
      "Social Engineering attacks",
      "Network scanning tools",
      "Footprinting through search engines",
      "DNS enumeration"
    ],
    correctAnswer: 2,
    "explanation": "The most basic option that is very responsive as well is Footprinting through search engines.",
    "category": "Search Engine Footprinting",
    "difficulty": "Easy"
  },
  {
    "id": 8,
    "question": "What information can attackers collect about an organization through search engines?",
    "options": [
      "Only employee names",
      "Only financial information",
      "Company's public URLs, location information, financial information, and job postings",
      "Only technical infrastructure details"
    ],
    correctAnswer: 2,
    "explanation": "Attackers can collect organization's official website information including public URLs, physical locations, financial information, and job site details.",
    "category": "Search Engine Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "How can job sites be used for footprinting?",
    "options": [
      "To directly hack company servers",
      "To steal employee credentials",
      "To gather company location, industry information, contact information, and employee details",
      "To send malware through job applications"
    ],
    correctAnswer: 2,
    "explanation": "Job sites provide organization's information including Company location, Industry information, Contact Information, number of employees, Job requirement, hardware, and software information.",
    "category": "Search Engine Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "What can attackers do with fake job postings on job sites?",
    "options": [
      "Directly access company databases",
      "Collect personal information from targeted individuals",
      "Install backdoors on company systems",
      "Encrypt company data"
    ],
    correctAnswer: 1,
    "explanation": "On these job sites, by a fake job posting, personal information can be collected from a targeted individual.",
    "category": "Search Engine Footprinting",
    "difficulty": "Hard"
  },
  {
    "id": 11,
    "question": "What service do Google, Yahoo, and other Alert services offer for monitoring targets?",
    "options": [
      "Direct system access",
      "Content monitoring services with alert features",
      "Real-time hacking tools",
      "Encryption services"
    ],
    correctAnswer: 1,
    "explanation": "Google, Yahoo, and other Alert services offer Content monitoring services with an alert feature that notifies the subscriber with the latest information related to subscribed topics.",
    "category": "Search Engine Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "Why are Groups, Forums, and Blogs considered valuable for information gathering?",
    "options": [
      "They provide direct access to company servers",
      "They can be a great source of sensitive information",
      "They contain encrypted company data",
      "They offer hacking tools for download"
    ],
    correctAnswer: 1,
    "explanation": "Groups, Forums, Blogs, and Communities can be a great source of sensitive information.",
    "category": "Search Engine Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "What is the purpose of Google Advanced Search Operators?",
    "options": [
      "To hack Google's servers",
      "To make searching more appropriate and focused on certain topics",
      "To bypass Google's security",
      "To encrypt search queries"
    ],
    correctAnswer: 1,
    "explanation": "Advanced search operators make the searching more appropriate and focused on a certain topic.",
    "category": "Google Hacking",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "What does the 'site:' operator do in Google searches?",
    "options": [
      "Searches for images on a specific site",
      "Searches for the result in the given domain",
      "Finds similar websites",
      "Displays cached versions of pages"
    ],
    correctAnswer: 1,
    "explanation": "The 'site:' operator searches for the result in the given domain.",
    "category": "Google Hacking",
    "difficulty": "Easy"
  },
  {
    "id": 15,
    "question": "What is the purpose of the 'cache:' operator?",
    "options": [
      "To clear browser cache",
      "To display the web pages stored in Cache",
      "To find cached passwords",
      "To encrypt cached data"
    ],
    correctAnswer: 1,
    "explanation": "The 'cache:' operator displays the web pages stored in Cache.",
    "category": "Google Hacking",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "What does the 'filetype:' operator help establish?",
    "options": [
      "The security level of files",
      "The kind of file that results return, like PDF",
      "The file permissions",
      "The file encryption type"
    ],
    correctAnswer: 1,
    "explanation": "The 'filetype:' operator establishes the kind of file that your results return, like a PDF.",
    "category": "Google Hacking",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "What is Google Hacking Database (GHDB)?",
    "options": [
      "A database of Google employee information",
      "A categorized database of queries designed to uncover information",
      "A collection of Google's security patches",
      "A database of encrypted Google searches"
    ],
    correctAnswer: 1,
    "explanation": "Google Hacking Database (GHDB) is a categorized database of queries designed to uncover information.",
    "category": "Google Hacking",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "Who popularized Google Hacking?",
    "options": [
      "Kevin Mitnick",
      "Johnny Long",
      "Edward Snowden",
      "Julian Assange"
    ],
    correctAnswer: 1,
    "explanation": "Google Hacking was popularized by Johnny Long.",
    "category": "Google Hacking",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "Why are Social Networking Sites considered one of the best information sources?",
    "options": [
      "Because they have weak security",
      "Because they provide direct access to user accounts",
      "Because they make it easy to find someone and get personal information",
      "Because they store encrypted company data"
    ],
    correctAnswer: 2,
    "explanation": "Social Networking is one of the best information sources among other sources as it has made quite easy to find someone and get personal information.",
    "category": "Social Media Footprinting",
    "difficulty": "Easy"
  },
  {
    "id": 20,
    "question": "What information can attackers gather from social media profiles?",
    "options": [
      "Only email addresses",
      "Only profile pictures",
      "Photo of the target, contact numbers, email addresses, date of birth, location, work details",
      "Only current status updates"
    ],
    correctAnswer: 2,
    "explanation": "From profiles, attackers can get: Photo of the target, Contact numbers, Email Addresses, Date of birth, Location, Work details.",
    "category": "Social Media Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "What type of information can attackers get from social media status updates?",
    "options": [
      "Only technical information",
      "Most recent personal information, location, family & friends information, activities, and upcoming events",
      "Only political views",
      "Only entertainment preferences"
    ],
    correctAnswer: 1,
    "explanation": "From status updates: Most recent personal information, Most recent location, Family & Friends information, Activities & Interest, Technology related information, Upcoming events information.",
    "category": "Social Media Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "What is Website Footprinting?",
    "options": [
      "Copying website design",
      "Monitoring and investigating target organization's official website for information",
      "Defacing websites",
      "Creating duplicate websites"
    ],
    correctAnswer: 1,
    "explanation": "Website Footprinting includes monitoring and investigating about the target organization's official website for gaining information.",
    "category": "Website Footprinting",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "What information can be gathered through Website Footprinting?",
    "options": [
      "Only website traffic statistics",
      "Only contact information",
      "Software running, versions, operating systems, sub-directories, database, scripting information",
      "Only financial transactions"
    ],
    correctAnswer: 2,
    "explanation": "Information includes: Software running, versions of these software's, operating systems, Sub-directories, database, scripting information, and other details.",
    "category": "Website Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "How can Netcraft.com help in website footprinting?",
    "options": [
      "By hacking websites directly",
      "By searching for operating systems in use by targeted organizations",
      "By providing encryption services",
      "By blocking website access"
    ],
    correctAnswer: 1,
    "explanation": "Netcraft.com can help in searching for Operating systems that are in use by the targeted organizations.",
    "category": "Website Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "What are Web Spiders or Web Crawlers used for in footprinting?",
    options: [
      "To attack website servers",
      "To perform systematic, automated browsing to gather specific information",
      "To encrypt website data",
      "To block website access"
    ],
    correctAnswer: 1,
    "explanation": "Web Spiders or Web Crawlers are internet bots used to perform systematic, automated browsing to gather specific information such as names, email addresses.",
    "category": "Website Footprinting",
    "difficulty": "Hard"
  },
  {
    "id": 26,
    "question": "What is website mirroring?",
    options: [
      "Creating a backup of website",
      "The process to mirror the entire website in the local system",
      "Displaying website on multiple screens",
      "Encrypting website content"
    ],
    correctAnswer: 1,
    "explanation": "Mirroring a website is the process to mirror the entire website in the local system.",
    "category": "Website Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 27,
    "question": "Why would an attacker mirror an entire website?",
    options: [
      "To improve website performance",
      "To inspect the website structure and find vulnerabilities offline",
      "To encrypt website data",
      "To block legitimate users"
    ],
    correctAnswer: 1,
    "explanation": "Downloading entire website enables the attacker to inspect the website, directories, structure and to find other vulnerabilities in an offline environment.",
    "category": "Website Footprinting",
    "difficulty": "Hard"
  },
  {
    "id": 28,
    "question": "What service does Archive.org provide for website footprinting?",
    options: [
      "Real-time website monitoring",
      "An archived version of websites",
      "Website encryption",
      "Website defacement tools"
    ],
    correctAnswer: 1,
    "explanation": "Archive.org is an online service that provides an archived version of websites.",
    "category": "Website Footprinting",
    "difficulty": "Easy"
  },
  {
    "id": 29,
    "question": "What do website monitoring tools like Website-Watcher do?",
    options: [
      "Attack websites directly",
      "Automatically check for updates and changes made to target websites",
      "Encrypt website traffic",
      "Block malicious users"
    ],
    correctAnswer: 1,
    "explanation": "These tools automatically check for updates and changes made to target websites.",
    "category": "Website Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "Why is Email considered valuable for footprinting?",
    options: [
      "Because emails are never encrypted",
      "Because email content may include hardware/software info, user credentials, network info, and financial information",
      "Because emails can be easily hacked",
      "Because email servers have weak security"
    ],
    correctAnswer: 1,
    "explanation": "Email content may include hardware and software information, user credentials, network and security devices information, financial information.",
    "category": "Email Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 31,
    "question": "What information can be obtained from email headers?",
    options: [
      "Only sender and receiver email addresses",
      "Only email subject",
      "Hop by hop trace of email along with IP addresses, Hop Name, and location",
      "Only email content"
    ],
    correctAnswer: 2,
    "explanation": "Tracking Email from Email header offer hop by hop trace of an email along with IP addresses, Hop Name, and location.",
    "category": "Email Footprinting",
    "difficulty": "Hard"
  },
  {
    "id": 32,
    "question": "Which websites are mentioned for Competitive Intelligence Gathering?",
    options: [
      "Facebook, Twitter, Instagram",
      "Google, Yahoo, Bing",
      "EDGAR, LexisNexis, Business Wire & CNBC",
      "Amazon, eBay, Alibaba"
    ],
    correctAnswer: 2,
    "explanation": "To get competitive information, you should visit websites like EDGAR, LexisNexis, Business Wire & CNBC.",
    "category": "Competitive Intelligence",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "What information do competitive intelligence websites provide?",
    options: [
      "Only employee names",
      "Only technical specifications",
      "Legal news, press releases, financial information, analysis reports, upcoming projects",
      "Only social media profiles"
    ],
    correctAnswer: 2,
    "explanation": "These websites gather information and reports of companies including legal news, press releases, financial information, analysis reports, and upcoming projects.",
    "category": "Competitive Intelligence",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "What tools are mentioned for monitoring website traffic of target companies?",
    options: [
      "Nmap and Metasploit",
      "Web-stat & Alexa",
      "Wireshark and Tcpdump",
      "Burp Suite and Zaprox"
    ],
    correctAnswer: 1,
    "explanation": "These tools include Web-stat & Alexa and other tools showing information of ranking of the targeted website, geographical view, etc.",
    "category": "Competitive Intelligence",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "What information does WHOIS lookup provide?",
    options: [
      "Only domain name",
      "Only IP address",
      "Domain name, ownership information, IP Address, Netblock data, Domain Name Servers",
      "Only email addresses"
    ],
    correctAnswer: 2,
    "explanation": "WHOIS helps to gain information regarding domain name, ownership information, IP Address, Netblock data, Domain Name Servers and other information.",
    "category": "WHOIS Footprinting",
    "difficulty": "Easy"
  },
  {
    "id": 36,
    "question": "What additional information does WHOIS include?",
    options: [
      "Only technical contact",
      "Email and postal address of registrar & admin along with contact details",
      "Only creation date",
      "Only expiration date"
    ],
    correctAnswer: 1,
    "explanation": "It also includes other information such as Email and postal address of registrar & admin along with contact details.",
    "category": "WHOIS Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 37,
    "question": "What is DNS Footprinting used for?",
    options: [
      "To encrypt DNS queries",
      "To identify a host within a targeted network",
      "To block DNS requests",
      "To create fake DNS entries"
    ],
    correctAnswer: 1,
    "explanation": "DNS lookup information is helpful to identify a host within a targeted network.",
    "category": "DNS Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 38,
    "question": "What does an 'A' record in DNS represent?",
    options: [
      "Domain's Mail Server",
      "The host's IP address",
      "Host Name Server",
      "Canonical naming for aliases"
    ],
    correctAnswer: 1,
    "explanation": "The 'A' record represents the host's IP address.",
    "category": "DNS Footprinting",
    "difficulty": "Easy"
  },
  {
    "id": 39,
    "question": "What does an 'MX' record indicate?",
    options: [
      "The host's IP address",
      "Domain's Mail Server",
      "Host Name Server",
      "Canonical naming for aliases"
    ],
    correctAnswer: 1,
    "explanation": "The 'MX' record indicates the Domain's Mail Server.",
    "category": "DNS Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 40,
    "question": "What is the purpose of Network Footprinting?",
    options: [
      "To create a map of the targeted network",
      "To encrypt network traffic",
      "To block network access",
      "To monitor network performance"
    ],
    correctAnswer: 0,
    "explanation": "Using network footprinting tools, an information seeker can create a map of the targeted network.",
    "category": "Network Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 41,
    "question": "What information can be extracted through Network Footprinting?",
    options: [
      "Only network speed",
      "Only number of devices",
      "Network address ranges, hostnames, exposed hosts, OS and application version information",
      "Only user passwords"
    ],
    correctAnswer: 2,
    "explanation": "Information includes: Network address ranges, Hostnames, Exposed hosts, OS and application version information, Patch state, Structure of applications.",
    "category": "Network Footprinting",
    "difficulty": "Hard"
  },
  {
    "id": 42,
    "question": "What does Traceroute provide in network footprinting?",
    options: [
      "Real-time network encryption",
      "Path information from source to destination in hop by hop manner",
      "Network bandwidth information",
      "Device manufacturer details"
    ],
    correctAnswer: 1,
    "explanation": "Traceroute results in the path information from source to destination in the hop by hop manner.",
    "category": "Network Footprinting",
    "difficulty": "Medium"
  },
  {
    "id": 43,
    "question": "Why are humans considered the easiest component to hack in footprinting?",
    options: [
      "Because humans have weak passwords",
      "Because information can be collected from humans more easily than from systems",
      "Because humans always click malicious links",
      "Because humans store passwords in plain text"
    ],
    correctAnswer: 1,
    "explanation": "We can collect information from a human quite easily than fetching information from systems.",
    "category": "Social Engineering",
    "difficulty": "Easy"
  },
  {
    "id": 44,
    "question": "What is Eavesdropping in social engineering?",
    options: [
      "Reading encrypted messages",
      "Gathering information by listening to conversations covertly",
      "Hacking email accounts",
      "Stealing physical documents"
    ],
    correctAnswer: 1,
    "explanation": "Eavesdropping is gathering information by listening to the conversation covertly.",
    "category": "Social Engineering",
    "difficulty": "Easy"
  },
  {
    "id": 45,
    "question": "What is Phishing in the context of footprinting?",
    options: [
      "Physical theft of information",
      "Sending legitimate-looking emails to targeted groups",
      "Direct network attacks",
      "Social media impersonation"
    ],
    correctAnswer: 1,
    "explanation": "In the Phishing process, Emails sent to a targeted group contains email message body which looks legitimate.",
    "category": "Social Engineering",
    "difficulty": "Easy"
  },
  {
    "id": 46,
    "question": "What is Shoulder Surfing?",
    options: [
      "Monitoring network traffic",
      "Gathering information by standing behind a target when they interact with sensitive information",
      "Hacking surveillance cameras",
      "Analyzing social media profiles"
    ],
    correctAnswer: 1,
    "explanation": "Shoulder Surfing is gathering information by standing behind a target when he is interacting with sensitive information.",
    "category": "Social Engineering",
    "difficulty": "Easy"
  },
  {
    "id": 47,
    "question": "What is Dumpster Diving?",
    options: [
      "Hacking database systems",
      "The process of looking for treasure in trash",
      "Stealing digital assets",
      "Creating fake identities"
    ],
    correctAnswer: 1,
    "explanation": "Dumpster Diving is the process of looking for treasure in trash.",
    "category": "Social Engineering",
    "difficulty": "Easy"
  },
  {
    "id": 48,
    "question": "What information can be found through Dumpster Diving?",
    options: [
      "Only food waste",
      "Phone bills, contact information, financial information, source codes",
      "Only old hardware",
      "Only broken equipment"
    ],
    correctAnswer: 1,
    "explanation": "It includes accessing the target's trash for finding phone bills, contact information's, financial information, source codes, and other helpful material.",
    "category": "Social Engineering",
    "difficulty": "Medium"
  },
  {
    "id": 49,
    "question": "What is a recommended countermeasure against footprinting?",
    options: [
      "Allow unlimited social media access",
      "Restrict access to social networking sites from corporate network",
      "Share all information publicly",
      "Use default configurations"
    ],
    correctAnswer: 1,
    "explanation": "Employees on an organization must be restricted to access social networking sites from the corporate network.",
    "category": "Countermeasures",
    "difficulty": "Easy"
  },
  {
    "id": 50,
    "question": "What should be avoided in Annual reports and Press releases to prevent footprinting?",
    options: [
      "Company logo",
      "Contact information",
      "Sensitive information",
      "Employee names"
    ],
    correctAnswer: 2,
    "explanation": "Avoid revealing sensitive information in Annual reports, Press releases, etc.",
    "category": "Countermeasures",
    "difficulty": "Medium"
  },
  {
    "id": 51,
    "question": "How can organizations prevent search engines from aiding footprinting?",
    options: [
      "By shutting down websites",
      "By preventing search engines to cache web pages",
      "By using only internal search engines",
      "By encrypting all web pages"
    ],
    correctAnswer: 1,
    "explanation": "Prevent search engines to cache web pages.",
    "category": "Countermeasures",
    "difficulty": "Hard"
  },
  {
    "id": 52,
    "question": "What education should be provided to employees regarding footprinting?",
    options: [
      "Only technical skills",
      "Only social media usage",
      "Education, training, and awareness of footprinting, impact, methodologies, and countermeasures",
      "Only password management"
    ],
    correctAnswer: 2,
    "explanation": "Provide education, training, and awareness of footprinting, impact, methodologies, and countermeasures to the employees.",
    "category": "Countermeasures",
    "difficulty": "Medium"
  },
  {
    "id": 53,
    "question": "Which of the following is NOT a social engineering technique mentioned?",
    options: [
      "Eavesdropping",
      "Shoulder Surfing",
      "Dumpster Diving",
      "SQL Injection"
    ],
    correctAnswer: 3,
    "explanation": "The mentioned social engineering techniques are: Eavesdropping, Shoulder Surfing, Dumpster Diving, Impersonation. SQL Injection is an application attack, not social engineering.",
    "category": "Social Engineering",
    "difficulty": "Medium"
  },
  {
    "id": 54,
    "question": "What does the 'CNAME' record in DNS allow?",
    options: [
      "IP address mapping",
      "Mail server configuration",
      "Canonical naming allowing aliases to a host",
      "Service records"
    ],
    correctAnswer: 2,
    "explanation": "CNAME allows canonical naming allowing aliases to a host.",
    "category": "DNS Footprinting",
    "difficulty": "Hard"
  },
  {
    "id": 55,
    "question": "Which of the following tools is mentioned for website mirroring?",
    options: [
      "Nmap",
      "Win HTTrack Website Copier",
      "Wireshark",
      "Metasploit"
    ],
    correctAnswer: 1,
    "explanation": "Win HTTrack Website Copier is mentioned in the list of website mirroring tools.",
    "category": "Website Footprinting",
    "difficulty": "Medium"
  }
]

const test3Questions =[
  {
    "id": 1,
    "question": "What phase follows Footprinting in the hacking process?",
    "options": [
      "Gaining Access phase",
      "Scanning Networks phase",
      "Maintaining Access phase",
      "Clearing Tracks phase"
    ],
    "correctAnswer": 1,
    "explanation": "After Footprinting phase, the next phase is Scanning Networks phase which requires information gathered from footprinting to proceed further.",
    "category": "Scanning Overview",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "What is Network Scanning?",
    "options": [
      "A method of attacking network systems directly",
      "A method of getting network information such as identification of hosts, port information, and services",
      "A method of encrypting network traffic",
      "A method of blocking network access"
    ],
    "correctAnswer": 1,
    "explanation": "Network Scanning is a method of getting network information such as identification of hosts, port information, and services by scanning networks and ports.",
    "category": "Scanning Overview",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "Which of the following is NOT a main objective of Network Scanning?",
    "options": [
      "To identify live hosts on a network",
      "To identify open & closed ports",
      "To identify user passwords",
      "To identify operating system information"
    ],
    "correctAnswer": 2,
    "explanation": "The main objectives are: To identify live hosts, open/closed ports, OS information, services running, running processes, security devices, system architecture, running services, and vulnerabilities. Identifying passwords is not mentioned as an objective.",
    "category": "Scanning Objectives",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "What does the Scanning Network phase include?",
    "options": [
      "Directly attacking target systems",
      "Probing the target network for getting information",
      "Installing malware on systems",
      "Encrypting stolen data"
    ],
    "correctAnswer": 1,
    "explanation": "Scanning Network phase includes probing to the target network for getting information. When a user probes another user, it can reveal much useful information from the reply received.",
    "category": "Scanning Overview",
    "difficulty": "Easy"
  },
  {
    "id": 5,
    "question": "What are the two types of Internet Protocol (IP) traffic mentioned?",
    "options": [
      "TCP and HTTP",
      "UDP and FTP",
      "TCP and UDP",
      "IP and ICMP"
    ],
    "correctAnswer": 2,
    "explanation": "There are two types of Internet Protocol (IP) traffic: TCP (Transmission Control Protocol) and UDP (User Datagram Protocol).",
    "category": "TCP/UDP Protocols",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "What is the characteristic of TCP communication?",
    "options": [
      "It is connectionless",
      "It is connection oriented",
      "It is faster than UDP",
      "It doesn't guarantee delivery"
    ],
    "correctAnswer": 1,
    "explanation": "TCP is connection oriented. Bidirectional communication takes place after successful connection establishment.",
    "category": "TCP/UDP Protocols",
    "difficulty": "Easy"
  },
  {
    "id": 7,
    "question": "What does the SYN flag do in TCP communication?",
    "options": [
      "Acknowledges receipt of a packet",
      "Indicates urgent data",
      "Initiates a connection between two hosts",
      "Gracefully closes a connection"
    ],
    "correctAnswer": 2,
    "explanation": "SYN initiates a connection between two hosts to facilitate communication.",
    "category": "TCP Flags",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "What does the ACK flag indicate in TCP communication?",
    "options": [
      "Initiates connection",
      "Indicates urgent data",
      "Acknowledges the receipt of a packet",
      "Resets connection"
    ],
    "correctAnswer": 2,
    "explanation": "ACK acknowledges the receipt of a packet.",
    "category": "TCP Flags",
    "difficulty": "Medium"
  },
  {
    "id": 9,
    "question": "What does the FIN flag do?",
    "options": [
      "Initiates connection",
      "Indicates urgent data",
      "Gracefully closes a connection",
      "Resets connection"
    ],
    "correctAnswer": 2,
    "explanation": "FIN tells the remote system about the end of the communication. In essence, this gracefully closes a connection.",
    "category": "TCP Flags",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "What does the RST flag do?",
    "options": [
      "Initiates connection",
      "Indicates urgent data",
      "Gracefully closes connection",
      "Resets a connection"
    ],
    "correctAnswer": 3,
    "explanation": "RST resets a connection.",
    "category": "TCP Flags",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "Which of the following is NOT part of the Scanning Methodology steps?",
    "options": [
      "Checking for live systems",
      "Discovering open ports",
      "Scanning beyond IDS",
      "Installing backdoors"
    ],
    "correctAnswer": 3,
    "explanation": "Scanning Methodology includes: Checking for live systems, Discovering open ports, Scanning beyond IDS, Banner grabbing, Scanning Vulnerabilities, Network Diagram, Proxies. Installing backdoors is part of gaining/maintaining access, not scanning.",
    "category": "Scanning Methodology",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "How is finding live hosts in a network typically done?",
    "options": [
      "Using HTTP packets",
      "Using ICMP Packets",
      "Using FTP packets",
      "Using DNS queries"
    ],
    "correctAnswer": 1,
    "explanation": "Finding live hosts in a network is done by ICMP Packets. The target replies ICMP Echo packets with ICMP echo reply.",
    "category": "Live Host Detection",
    "difficulty": "Easy"
  },
  {
    "id": 13,
    "question": "What protocol is used for discovery of network services without server-based configuration like DHCP and DNS?",
    "options": [
      "SSH Protocol",
      "SSDP Protocol",
      "SSL Protocol",
      "SMTP Protocol"
    ],
    "correctAnswer": 1,
    "explanation": "Simple Service Discovery Protocol (SSDP) is a protocol used for discovery of network services without the assistance of server-based configuration like DHCP and DNS.",
    "category": "Network Protocols",
    "difficulty": "Hard"
  },
  {
    "id": 14,
    "question": "What is another name for TCP Connect Scan?",
    "options": [
      "Stealth Scan",
      "Half-open Scan",
      "Full Open Scan",
      "Xmas Scan"
    ],
    "correctAnswer": 2,
    "explanation": "Full Open Scan is also known as TCP Connect Scan. It's the type where Three-way handshaking session initiates and completes.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 15,
    "question": "What is the major advantage of Full Open Scanning?",
    "options": [
      "It cannot be detected by firewalls",
      "It ensures the response that the targeted host is live and the connection is complete",
      "It doesn't require network access",
      "It bypasses all security systems"
    ],
    "correctAnswer": 1,
    "explanation": "Full Open Scanning ensures the response that the targeted host is live and the connection is complete. It is a major advantage of Full Open Scanning.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "What is the disadvantage of Full Open Scanning?",
    "options": [
      "It doesn't work on Windows systems",
      "It can be detected, logged by security devices such as Firewalls and IDS",
      "It requires super user privileges",
      "It only works on closed ports"
    ],
    correctAnswer: 1,
    "explanation": "However, it can be detected, logged by security devices such as Firewalls and IDS.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 17,
    "question": "What is another name for Half-Open Scan?",
    "options": [
      "Full Open Scan",
      "Stealth Scan",
      "Xmas Scan",
      "NULL Scan"
    ],
    correctAnswer: 1,
    "explanation": "Half-Open Scan is also known as Stealth Scan.",
    "category": "Scanning Techniques",
    "difficulty": "Easy"
  },
  {
    "id": 18,
    "question": "In Stealth (Half-open) Scan, what does the initiator send after receiving SYN+ACK?",
    "options": [
      "ACK packet",
      "Another SYN packet",
      "RST packet",
      "FIN packet"
    ],
    correctAnswer: 2,
    "explanation": "Host A sends the Sync packet to initiate handshaking. Receiving host replies with Sync+Ack packet. Host A, instead of Acknowledging with Ack packet, responds with RST.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 19,
    "question": "What flags are set in an Xmas Scan packet?",
    "options": [
      "Only SYN flag",
      "Only FIN flag",
      "URG, PSH & FIN flags",
      "Only ACK flag"
    ],
    correctAnswer: 2,
    "explanation": "Xmas Scan contains multiple flags. Packet sent to the target along with URG, PSH & FIN; or a packet having all flags creates an abnormal situation.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "How does a closed port respond to an Xmas Scan?",
    "options": [
      "With SYN+ACK packet",
      "With single RST packet",
      "With no response",
      "With ACK packet"
    ],
    correctAnswer: 1,
    "explanation": "Closed port responds with single RST packet to Xmas Scan.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "What is the main characteristic of FIN Scan?",
    "options": [
      "Sends packet with only SYN flag",
      "Sends packet with only FIN flag set",
      "Sends packet with all flags",
      "Sends packet with no flags"
    ],
    correctAnswer: 1,
    "explanation": "FIN Scan is the process of sending the packet having only FIN flag set.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 22,
    "question": "In FIN Scan, when is a port considered open?",
    "options": [
      "When it responds with SYN+ACK",
      "When it responds with RST",
      "When there is no response",
      "When it responds with ACK"
    ],
    correctAnswer: 2,
    "explanation": "FIN Scan packets, when sent to the target, the port is considered to be open if there is no response.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 23,
    "question": "What is NULL Scan?",
    "options": [
      "Sends packet with SYN flag",
      "Sends packet with FIN flag",
      "Sends packet without any flag set",
      "Sends packet with all flags set"
    ],
    correctAnswer: 2,
    "explanation": "NULL Scan is the process of sending the packet without any flag set.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "How does an open port respond to NULL Scan?",
    "options": [
      "With SYN+ACK",
      "With RST",
      "With no response",
      "With ACK"
    ],
    correctAnswer: 2,
    "explanation": "If Null Scan packet sends to an open port, it brings no response.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "What flag is set in ACK Flag Probe Scanning?",
    "options": [
      "SYN flag",
      "FIN flag",
      "ACK flag",
      "URG flag"
    ],
    correctAnswer: 2,
    "explanation": "ACK flag Scanning technique sends TCP packet with ACK flag set towards the target.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 26,
    "question": "What does ACK Probe scanning help identify?",
    "options": [
      "User passwords",
      "Filtering systems",
      "Encryption methods",
      "Operating system version"
    ],
    correctAnswer: 1,
    "explanation": "ACK Probe scanning also helps in identifying the filtering system.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 27,
    "question": "What is IDLE/IPID Header Scan also known for?",
    "options": [
      "Being the fastest scan",
      "Remaining low profile and hiding attacker identity",
      "Working on all operating systems",
      "Bypassing all firewalls"
    ],
    correctAnswer: 1,
    "explanation": "IDLE/IPID Header Scan is a unique and effective technique that is capable of remaining low profile. Idle scanning describes the hiding ability of attacker.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 28,
    "question": "In IDLE Scan, what system does the attacker use to bounce packets?",
    "options": [
      "The attacker's own system",
      "The target system",
      "Zombie's system",
      "DNS server"
    ],
    correctAnswer: 2,
    "explanation": "Attacker hides its identity by instead of sending the packet through its system, the scanning process done by bouncing packets from Zombie's system.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 29,
    "question": "What does every IP packet have that is important for IDLE Scan?",
    "options": [
      "MAC Address",
      "Fragment Identification Number (IPID)",
      "TTL value",
      "Checksum"
    ],
    correctAnswer: 1,
    "explanation": "Every IP packet has Fragment Identification Number (IPID). OS increments IPID for each packet.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 30,
    "question": "In IDLE Scan, if the port is open, how much is the IPID incremented?",
    "options": [
      "By 1",
      "By 2",
      "By 3",
      "Not incremented"
    ],
    correctAnswer: 1,
    "explanation": "Port is open if IPID is incremented by 2 in IDLE Scan.",
    "category": "Scanning Techniques",
    "difficulty": "Hard"
  },
  {
    "id": 31,
    "question": "What response does a closed port give to a SYN packet?",
    "options": [
      "SYN+ACK packet",
      "ACK packet",
      "RST packet",
      "No response"
    ],
    correctAnswer: 2,
    "explanation": "Target Machine responds with RST packet if the port is closed.",
    "category": "TCP Responses",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "What is the purpose of checking for live systems first in scanning methodology?",
    "options": [
      "To identify which systems to attack first",
      "To avoid wasting time scanning non-existent systems",
      "To identify the strongest security systems",
      "To map network topology completely"
    ],
    correctAnswer: 1,
    "explanation": "Initially, you must know about the hosts which are living in a targeted network. This prevents wasting time on non-existent systems.",
    "category": "Scanning Methodology",
    "difficulty": "Easy"
  },
  {
    "id": 33,
    "question": "Which scan type is most likely to be logged by security devices?",
    "options": [
      "Stealth Scan",
      "Full Open Scan",
      "IDLE Scan",
      "FIN Scan"
    ],
    correctAnswer: 1,
    "explanation": "Full Open Scan can be detected, logged by security devices such as Firewalls and IDS.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "Why do modern systems often ignore Xmas Scan requests?",
    "options": [
      "Because they are too slow",
      "Because the combination of URG, PSH & FIN flags is bogus",
      "Because they only respond to SYN packets",
      "Because they have built-in Xmas Scan protection"
    ],
    correctAnswer: 1,
    "explanation": "Modern systems ignore or drop Xmas Scan requests because the combination of these flags is bogus.",
    "category": "Scanning Techniques",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "What is the main purpose of banner grabbing in scanning methodology?",
    "options": [
      "To identify open ports",
      "To identify service versions and information",
      "To identify live hosts",
      "To identify network architecture"
    ],
    correctAnswer: 1,
    "explanation": "Banner grabbing helps identify service versions and information running on open ports.",
    "category": "Scanning Methodology",
    "difficulty": "Medium"
  }
]


const test4Questions =[
  {
    "id": 1,
    "question": "What does OWASP Top Ten represent?",
    "options": [
      "The top 10 programming languages for security",
      "The most critical web application security risks identified by OWASP",
      "The top 10 security tools recommended by OWASP",
      "The 10 most secure web frameworks"
    ],
    "correctAnswer": 1,
    "explanation": "OWASP Top Ten represents the most critical web application security risks as identified by the Open Worldwide Application Security Project (OWASP).",
    "category": "OWASP Overview",
    "difficulty": "Easy"
  },
  {
    "id": 2,
    "question": "Which OWASP Top 10 category occurs when authorization checks are not properly enforced?",
    "options": [
      "Cryptographic Failures",
      "Broken Access Control",
      "Injection",
      "Security Misconfiguration"
    ],
    "correctAnswer": 1,
    "explanation": "Broken Access Control occurs when authorization checks are not properly enforced, allowing users to access resources beyond their permissions.",
    "category": "Broken Access Control",
    "difficulty": "Easy"
  },
  {
    "id": 3,
    "question": "What is an example of Broken Access Control?",
    "options": [
      "Weak encryption algorithms",
      "SQL Injection",
      "Insecure Direct Object References (IDOR)",
      "Default credentials"
    ],
    "correctAnswer": 2,
    "explanation": "Examples of Broken Access Control include: Viewing or modifying another user's data, Privilege escalation, and Insecure Direct Object References (IDOR).",
    "category": "Broken Access Control",
    "difficulty": "Medium"
  },
  {
    "id": 4,
    "question": "What is the recommended mitigation for Broken Access Control?",
    "options": [
      "Use strong encryption",
      "Enforce server-side authorization",
      "Use parameterized queries",
      "Implement multi-factor authentication"
    ],
    "correctAnswer": 1,
    "explanation": "Mitigation for Broken Access Control includes: Enforce server-side authorization, Deny by default, Use role-based access control (RBAC).",
    "category": "Broken Access Control",
    "difficulty": "Medium"
  },
  {
    "id": 5,
    "question": "Which OWASP Top 10 category involves sensitive data not being adequately protected due to weak or missing encryption?",
    "options": [
      "Cryptographic Failures",
      "Injection",
      "Insecure Design",
      "Security Logging Failures"
    ],
    "correctAnswer": 0,
    "explanation": "Cryptographic Failures happen when sensitive data is not adequately protected due to weak or missing encryption.",
    "category": "Cryptographic Failures",
    "difficulty": "Easy"
  },
  {
    "id": 6,
    "question": "What is an example of Cryptographic Failures?",
    "options": [
      "Privilege escalation",
      "Plaintext passwords",
      "No audit logs",
      "Unpatched servers"
    ],
    "correctAnswer": 1,
    "explanation": "Examples of Cryptographic Failures include: Plaintext passwords, Weak encryption algorithms, Improper key management.",
    "category": "Cryptographic Failures",
    "difficulty": "Medium"
  },
  {
    "id": 7,
    "question": "What mitigation is recommended for Cryptographic Failures?",
    "options": [
      "Use role-based access control",
      "Use strong encryption (AES-256, TLS 1.2+)",
      "Implement secure session handling",
      "Use parameterized queries"
    ],
    "correctAnswer": 1,
    "explanation": "Mitigation for Cryptographic Failures includes: Use strong encryption (AES-256, TLS 1.2+), Encrypt data at rest and in transit, Secure key storage.",
    "category": "Cryptographic Failures",
    "difficulty": "Medium"
  },
  {
    "id": 8,
    "question": "Which OWASP Top 10 category occurs when untrusted user input is interpreted as commands or queries?",
    "options": [
      "Injection",
      "Broken Access Control",
      "Security Misconfiguration",
      "Vulnerable Components"
    ],
    "correctAnswer": 0,
    "explanation": "Injection occurs when untrusted user input is interpreted as commands or queries by the application.",
    "category": "Injection",
    "difficulty": "Easy"
  },
  {
    "id": 9,
    "question": "What is NOT an example of Injection attacks?",
    "options": [
      "SQL Injection",
      "Command Injection",
      "LDAP Injection",
      "Password Injection"
    ],
    "correctAnswer": 3,
    "explanation": "Examples of Injection include: SQL Injection, Command Injection, LDAP Injection. Password Injection is not a standard injection type.",
    "category": "Injection",
    "difficulty": "Medium"
  },
  {
    "id": 10,
    "question": "What is the primary impact of Injection attacks?",
    "options": [
      "Data tampering",
      "Database compromise, remote code execution",
      "Account takeover",
      "Delayed breach detection"
    ],
    "correctAnswer": 1,
    "explanation": "The impact of Injection is database compromise and remote code execution.",
    "category": "Injection",
    "difficulty": "Medium"
  },
  {
    "id": 11,
    "question": "What mitigation is effective against Injection attacks?",
    "options": [
      "Use parameterized queries",
      "Disable unused features",
      "Regular patching",
      "Centralized logging"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation for Injection includes: Use parameterized queries, Input validation, ORM frameworks.",
    "category": "Injection",
    "difficulty": "Medium"
  },
  {
    "id": 12,
    "question": "What does 'Insecure Design' refer to in OWASP Top 10?",
    "options": [
      "Poor UI/UX design",
      "Fundamental flaws in application architecture and business logic",
      "Outdated website design",
      "Insecure coding practices"
    ],
    "correctAnswer": 1,
    "explanation": "Insecure Design refers to fundamental flaws in application architecture and business logic that cannot be fixed by patching.",
    "category": "Insecure Design",
    "difficulty": "Medium"
  },
  {
    "id": 13,
    "question": "Which is an example of Insecure Design?",
    "options": [
      "Weak passwords",
      "Missing rate limiting",
      "Unpatched servers",
      "Verbose error messages"
    ],
    "correctAnswer": 1,
    "explanation": "Examples of Insecure Design include: Missing rate limiting, No threat modeling, Poor authentication flows.",
    "category": "Insecure Design",
    "difficulty": "Medium"
  },
  {
    "id": 14,
    "question": "What mitigation strategy addresses Insecure Design?",
    "options": [
      "Secure SDLC (Software Development Life Cycle)",
      "Automated configuration scanning",
      "Software Composition Analysis",
      "SIEM integration"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation for Insecure Design includes: Secure SDLC, Threat modeling, Secure design patterns.",
    "category": "Insecure Design",
    "difficulty": "Hard"
  },
  {
    "id": 15,
    "question": "What causes Security Misconfiguration according to OWASP?",
    "options": [
      "Weak encryption algorithms",
      "Improper security settings, default configurations, or unnecessary enabled services",
      "Untrusted user input",
      "Lack of multi-factor authentication"
    ],
    "correctAnswer": 1,
    "explanation": "Security Misconfiguration arises from improper security settings, default configurations, or unnecessary enabled services.",
    "category": "Security Misconfiguration",
    "difficulty": "Medium"
  },
  {
    "id": 16,
    "question": "Which is an example of Security Misconfiguration?",
    "options": [
      "LDAP Injection",
      "Default credentials",
      "No threat modeling",
      "Weak session handling"
    ],
    "correctAnswer": 1,
    "explanation": "Examples of Security Misconfiguration include: Default credentials, Open cloud storage, Verbose error messages.",
    "category": "Security Misconfiguration",
    "difficulty": "Easy"
  },
  {
    "id": 17,
    "question": "What is a recommended mitigation for Security Misconfiguration?",
    "options": [
      "Use parameterized queries",
      "Harden configurations",
      "Code signing",
      "Threat modeling"
    ],
    "correctAnswer": 1,
    "explanation": "Mitigation for Security Misconfiguration includes: Harden configurations, Disable unused features, Automated configuration scanning.",
    "category": "Security Misconfiguration",
    "difficulty": "Medium"
  },
  {
    "id": 18,
    "question": "Which OWASP category involves using libraries or frameworks with known vulnerabilities?",
    "options": [
      "Vulnerable and Outdated Components",
      "Software Integrity Failures",
      "Security Misconfiguration",
      "Cryptographic Failures"
    ],
    "correctAnswer": 0,
    "explanation": "Vulnerable and Outdated Components occur when applications use libraries or frameworks with known vulnerabilities.",
    "category": "Vulnerable Components",
    "difficulty": "Easy"
  },
  {
    "id": 19,
    "question": "What is an example of Vulnerable and Outdated Components?",
    "options": [
      "Plaintext passwords",
      "Old frameworks",
      "Missing rate limiting",
      "No audit logs"
    ],
    "correctAnswer": 1,
    "explanation": "Examples include: Old frameworks, Unpatched servers, Vulnerable plugins.",
    "category": "Vulnerable Components",
    "difficulty": "Medium"
  },
  {
    "id": 20,
    "question": "What mitigation helps address Vulnerable and Outdated Components?",
    "options": [
      "Dependency management",
      "URL validation",
      "Secure session handling",
      "Network segmentation"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation includes: Dependency management, Regular patching, Software Composition Analysis (SCA).",
    "category": "Vulnerable Components",
    "difficulty": "Medium"
  },
  {
    "id": 21,
    "question": "Which OWASP category involves weak or incorrectly implemented authentication mechanisms?",
    "options": [
      "Identification and Authentication Failures",
      "Broken Access Control",
      "Injection",
      "Security Logging Failures"
    ],
    "correctAnswer": 0,
    "explanation": "Identification and Authentication Failures happen when authentication mechanisms are weak or incorrectly implemented.",
    "category": "Authentication Failures",
    "difficulty": "Easy"
  },
  {
    "id": 22,
    "question": "What is an example of Identification and Authentication Failures?",
    "options": [
      "SQL Injection",
      "Weak passwords",
      "Insecure Direct Object References",
      "Unsigned updates"
    ],
    "correctAnswer": 1,
    "explanation": "Examples include: Weak passwords, No MFA, Session fixation.",
    "category": "Authentication Failures",
    "difficulty": "Easy"
  },
  {
    "id": 23,
    "question": "What is a recommended mitigation for Authentication Failures?",
    "options": [
      "Multi-factor authentication",
      "Parameterized queries",
      "Harden configurations",
      "Dependency management"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation includes: Multi-factor authentication, Secure session handling, Password policies.",
    "category": "Authentication Failures",
    "difficulty": "Medium"
  },
  {
    "id": 24,
    "question": "Which OWASP category occurs when software updates or CI/CD pipelines are not verified for integrity?",
    "options": [
      "Software and Data Integrity Failures",
      "Security Misconfiguration",
      "Vulnerable Components",
      "Cryptographic Failures"
    ],
    "correctAnswer": 0,
    "explanation": "Software and Data Integrity Failures occur when software updates, CI/CD pipelines, or data are not verified for integrity.",
    "category": "Integrity Failures",
    "difficulty": "Medium"
  },
  {
    "id": 25,
    "question": "What is an example of Software and Data Integrity Failures?",
    "options": [
      "Default credentials",
      "Unsigned updates",
      "Weak passwords",
      "Plaintext passwords"
    ],
    "correctAnswer": 1,
    "explanation": "Examples include: Unsigned updates, Insecure CI/CD pipelines, Deserialization attacks.",
    "category": "Integrity Failures",
    "difficulty": "Hard"
  },
  {
    "id": 26,
    "question": "What mitigation helps prevent Software and Data Integrity Failures?",
    "options": [
      "Code signing",
      "Role-based access control",
      "Input validation",
      "Automated configuration scanning"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation includes: Code signing, Integrity verification, Secure CI/CD.",
    "category": "Integrity Failures",
    "difficulty": "Hard"
  },
  {
    "id": 27,
    "question": "Which OWASP category involves failure to log security events or monitor suspicious activities?",
    "options": [
      "Security Logging and Monitoring Failures",
      "Broken Access Control",
      "Insecure Design",
      "Identification Failures"
    ],
    "correctAnswer": 0,
    "explanation": "Security Logging and Monitoring Failures occur when applications fail to log security events or monitor suspicious activities.",
    "category": "Logging & Monitoring",
    "difficulty": "Medium"
  },
  {
    "id": 28,
    "question": "What is an example of Security Logging and Monitoring Failures?",
    "options": [
      "No audit logs",
      "Old frameworks",
      "Missing rate limiting",
      "Insecure Direct Object References"
    ],
    "correctAnswer": 0,
    "explanation": "Examples include: No audit logs, No intrusion alerts, Logs not monitored.",
    "category": "Logging & Monitoring",
    "difficulty": "Medium"
  },
  {
    "id": 29,
    "question": "What mitigation addresses Security Logging and Monitoring Failures?",
    "options": [
      "Centralized logging",
      "Strong encryption",
      "Parameterized queries",
      "Secure design patterns"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation includes: Centralized logging, SIEM integration, Incident response plans.",
    "category": "Logging & Monitoring",
    "difficulty": "Medium"
  },
  {
    "id": 30,
    "question": "What does SSRF stand for in OWASP Top 10?",
    "options": [
      "Server-Side Request Forgery",
      "Secure Server Request Framework",
      "System Security Response Function",
      "Server-Side Resource Fetching"
    ],
    "correctAnswer": 0,
    "explanation": "SSRF stands for Server-Side Request Forgery.",
    "category": "SSRF",
    "difficulty": "Easy"
  },
  {
    "id": 31,
    "question": "When does SSRF occur?",
    "options": [
      "When user input is not validated",
      "When a server fetches external resources based on user input without proper validation",
      "When authentication fails",
      "When encryption is weak"
    ],
    "correctAnswer": 1,
    "explanation": "SSRF occurs when a server fetches external resources based on user input without proper validation.",
    "category": "SSRF",
    "difficulty": "Medium"
  },
  {
    "id": 32,
    "question": "What is an example of SSRF attack?",
    "options": [
      "SQL Injection",
      "Accessing internal services",
      "Weak passwords",
      "Default credentials"
    ],
    "correctAnswer": 1,
    "explanation": "Examples of SSRF include: Accessing internal services, Cloud metadata attacks.",
    "category": "SSRF",
    "difficulty": "Medium"
  },
  {
    "id": 33,
    "question": "What is the impact of SSRF attacks?",
    "options": [
      "Database compromise",
      "Internal network exposure, cloud credential theft",
      "Account takeover",
      "Data tampering"
    ],
    "correctAnswer": 1,
    "explanation": "Impact of SSRF includes: Internal network exposure, cloud credential theft.",
    "category": "SSRF",
    "difficulty": "Medium"
  },
  {
    "id": 34,
    "question": "What mitigation helps prevent SSRF attacks?",
    "options": [
      "URL validation",
      "Multi-factor authentication",
      "Regular patching",
      "Secure session handling"
    ],
    "correctAnswer": 0,
    "explanation": "Mitigation for SSRF includes: URL validation, Network segmentation, Disable unnecessary outbound requests.",
    "category": "SSRF",
    "difficulty": "Medium"
  },
  {
    "id": 35,
    "question": "Which OWASP Top 10 category is specifically mentioned as being widely used in industry, audits, certifications, and university curricula?",
    "options": [
      "Broken Access Control",
      "OWASP Top Ten framework overall",
      "Injection",
      "Cryptographic Failures"
    ],
    "correctAnswer": 1,
    "explanation": "The OWASP Top Ten framework is widely used in industry, audits, certifications, and university curricula.",
    "category": "OWASP Overview",
    "difficulty": "Easy"
  }
]
// Combine all tests
const allTests = [
  {
    id: 1,
    name: "Information Security",
    description: "Covers security concepts, data breaches, policies, and best practices",
    icon: Shield,
    color: "blue",
    questions: test1Questions,
    questionCount: test1Questions.length,
    timeLimit: 30 // minutes
  },
  {
    id: 2,
    name: "Footprinting & Reconnaissance",
    description: "Covers information gathering techniques and reconnaissance methods",
    icon: Search,
    color: "green",
    questions: test2Questions,
    questionCount: test2Questions.length,
    timeLimit: 30
  },
  {
    id: 3,
    name: "Scanning Networks",
    description: "Covers network scanning techniques, port scanning, and vulnerability assessment",
    icon: Network,
    color: "purple",
    questions: test3Questions,
    questionCount: test3Questions.length,
    timeLimit: 30
  },
  {
    id: 4,
    name: "OWASP Top 10",
    description: "Covers the most critical web application security risks",
    icon: Bug,
    color: "orange",
    questions: test4Questions,
    questionCount: test4Questions.length,
    timeLimit: 30
  }
];

// Storage key for saving progress
const STORAGE_KEY = 'quiz_app_progress';

// Function to save progress to localStorage
const saveProgress = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
};

// Function to load progress from localStorage
const loadProgress = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Error loading progress:', error);
    return null;
  }
};

// Function to clear progress
const clearProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing progress:', error);
  }
};

export default function InformationSecurityMCQApp() {
  // State management
  const [currentTest, setCurrentTest] = useState(null);
  const [questionsData, setQuestionsData] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState(new Set());
  const [showQuestionList, setShowQuestionList] = useState(false);
  const [showTestSelection, setShowTestSelection] = useState(true);
  const [hasSavedProgress, setHasSavedProgress] = useState(false);
  const [quizStartTime, setQuizStartTime] = useState(null);

  // Load saved progress on initial render
  useEffect(() => {
    const savedProgress = loadProgress();
    if (savedProgress) {
      setHasSavedProgress(true);
      
      // If there's saved progress and user refreshes, show the saved state
      if (savedProgress.currentTest && savedProgress.quizStarted) {
        const savedTest = allTests.find(test => test.id === savedProgress.currentTest.id);
        if (savedTest) {
          setCurrentTest(savedTest);
          setQuestionsData(savedTest.questions);
          setCurrentQuestion(savedProgress.currentQuestion || 0);
          setSelectedAnswers(savedProgress.selectedAnswers || {});
          setQuizStarted(savedProgress.quizStarted || false);
          setShowTestSelection(false);
          setAnsweredQuestions(new Set(savedProgress.answeredQuestions || []));
          setTimeLeft(savedProgress.timeLeft || savedTest.timeLimit * 60);
          setQuizStartTime(savedProgress.quizStartTime || Date.now());
          
          // Set isAnswered based on current question
          if (savedProgress.selectedAnswers && savedProgress.selectedAnswers[savedProgress.currentQuestion] !== undefined) {
            setIsAnswered(true);
          }
          
          // Calculate remaining time based on elapsed time
          if (savedProgress.quizStartTime && savedProgress.timeLeft) {
            const elapsedSeconds = Math.floor((Date.now() - savedProgress.quizStartTime) / 1000);
            const remainingTime = Math.max(0, savedProgress.timeLeft - elapsedSeconds);
            setTimeLeft(remainingTime);
          }
        }
      }
    }
  }, []);

  // Save progress whenever relevant state changes
  useEffect(() => {
    if (currentTest && quizStarted) {
      const progressData = {
        currentTest: {
          id: currentTest.id,
          name: currentTest.name
        },
        currentQuestion,
        selectedAnswers,
        quizStarted,
        answeredQuestions: Array.from(answeredQuestions),
        timeLeft,
        quizStartTime: quizStartTime || Date.now()
      };
      saveProgress(progressData);
    }
  }, [currentTest, currentQuestion, selectedAnswers, quizStarted, answeredQuestions, timeLeft, quizStartTime]);

  // Initialize time based on current test
  useEffect(() => {
    if (currentTest) {
      setTimeLeft(currentTest.timeLimit * 60);
    }
  }, [currentTest]);

  // Timer effect
  useEffect(() => {
    if (!quizStarted || showResults || timeLeft <= 0 || !currentTest) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          handleFinishQuiz();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizStarted, showResults, timeLeft, currentTest]);

  // Handle test selection
  const handleTestSelect = (test) => {
    setCurrentTest(test);
    setQuestionsData(test.questions);
    setShowTestSelection(false);
    resetQuizState();
  };

  // Reset quiz state
  const resetQuizState = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setScore(0);
    setIsAnswered(false);
    setShowExplanation(false);
    setAnsweredQuestions(new Set());
    setShowQuestionList(false);
    setShowResults(false);
    setQuizStarted(false);
    setQuizStartTime(null);
    clearProgress();
  };

  // Handle answer selection
  const handleAnswerSelect = (optionIndex) => {
    if (isAnswered) return;

    const newSelectedAnswers = {
      ...selectedAnswers,
      [currentQuestion]: optionIndex
    };
    setSelectedAnswers(newSelectedAnswers);
    setIsAnswered(true);
    
    setAnsweredQuestions(new Set([...answeredQuestions, currentQuestion]));
  };

  // Handle next question
  const handleNext = () => {
    if (currentQuestion < questionsData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setIsAnswered(false);
      setShowExplanation(false);
    }
  };

  // Handle previous question
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setIsAnswered(true);
      setShowExplanation(false);
    }
  };

  // Jump to specific question
  const handleJumpToQuestion = (index) => {
    setCurrentQuestion(index);
    setIsAnswered(answeredQuestions.has(index));
    setShowExplanation(false);
  };

  // Calculate score and show results
  const handleFinishQuiz = () => {
    let correctCount = 0;
    questionsData.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++;
      }
    });
    
    setScore(correctCount);
    setShowResults(true);
    clearProgress();
  };

  // Reset current quiz
  const handleResetQuiz = () => {
    resetQuizState();
    setTimeLeft(currentTest.timeLimit * 60);
    setQuizStarted(true);
    setQuizStartTime(Date.now());
  };

  // Start quiz
  const handleStartQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(currentTest.timeLimit * 60);
    setQuizStartTime(Date.now());
  };

  // Resume quiz from saved progress
  const handleResumeQuiz = () => {
    const savedProgress = loadProgress();
    if (savedProgress && savedProgress.currentTest) {
      const savedTest = allTests.find(test => test.id === savedProgress.currentTest.id);
      if (savedTest) {
        setCurrentTest(savedTest);
        setQuestionsData(savedTest.questions);
        setCurrentQuestion(savedProgress.currentQuestion || 0);
        setSelectedAnswers(savedProgress.selectedAnswers || {});
        setQuizStarted(true);
        setShowTestSelection(false);
        setAnsweredQuestions(new Set(savedProgress.answeredQuestions || []));
        
        // Calculate remaining time based on elapsed time
        if (savedProgress.quizStartTime && savedProgress.timeLeft) {
          const elapsedSeconds = Math.floor((Date.now() - savedProgress.quizStartTime) / 1000);
          const remainingTime = Math.max(0, savedProgress.timeLeft - elapsedSeconds);
          setTimeLeft(remainingTime);
          setQuizStartTime(savedProgress.quizStartTime);
        } else {
          setTimeLeft(savedTest.timeLimit * 60);
          setQuizStartTime(Date.now());
        }
        
        if (savedProgress.selectedAnswers && savedProgress.selectedAnswers[savedProgress.currentQuestion] !== undefined) {
          setIsAnswered(true);
        }
      }
    }
  };

  // Discard saved progress
  const handleDiscardProgress = () => {
    clearProgress();
    setHasSavedProgress(false);
    resetQuizState();
  };

  // Go back to test selection
  const handleBackToTests = () => {
    setCurrentTest(null);
    setQuestionsData([]);
    resetQuizState();
    setShowTestSelection(true);
  };

  // Format time display
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  // Calculate progress percentage
  const progressPercentage = questionsData.length > 0 ? ((answeredQuestions.size) / questionsData.length) * 100 : 0;

  // Get result message based on score
  const getResultMessage = () => {
    if (questionsData.length === 0) return "";
    const percentage = (score / questionsData.length) * 100;
    
    if (percentage >= 90) return "Outstanding! You're an Expert!";
    if (percentage >= 80) return "Excellent! Strong understanding of concepts.";
    if (percentage >= 70) return "Very Good! Solid knowledge.";
    if (percentage >= 60) return "Good! You understand the fundamentals well.";
    if (percentage >= 50) return "Fair. Review the material for better understanding.";
    return "Needs Improvement. Study the concepts and try again.";
  };

  // Get result color based on score
  const getResultColor = () => {
    if (questionsData.length === 0) return "text-gray-600";
    const percentage = (score / questionsData.length) * 100;
    
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 80) return "text-green-500";
    if (percentage >= 70) return "text-blue-500";
    if (percentage >= 60) return "text-yellow-500";
    if (percentage >= 50) return "text-orange-500";
    return "text-red-500";
  };

  // Get difficulty badge color
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700 border-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Get test color classes
  const getTestColorClasses = (color) => {
    switch(color) {
      case 'blue': return {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        border: 'border-blue-200',
        button: 'bg-blue-600 hover:bg-blue-700',
        light: 'bg-blue-50',
        medium: 'bg-blue-500'
      };
      case 'green': return {
        bg: 'bg-green-100',
        text: 'text-green-600',
        border: 'border-green-200',
        button: 'bg-green-600 hover:bg-green-700',
        light: 'bg-green-50',
        medium: 'bg-green-500'
      };
      case 'purple': return {
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        border: 'border-purple-200',
        button: 'bg-purple-600 hover:bg-purple-700',
        light: 'bg-purple-50',
        medium: 'bg-purple-500'
      };
      case 'orange': return {
        bg: 'bg-orange-100',
        text: 'text-orange-600',
        border: 'border-orange-200',
        button: 'bg-orange-600 hover:bg-orange-700',
        light: 'bg-orange-50',
        medium: 'bg-orange-500'
      };
      default: return {
        bg: 'bg-gray-100',
        text: 'text-gray-600',
        border: 'border-gray-200',
        button: 'bg-gray-600 hover:bg-gray-700',
        light: 'bg-gray-50',
        medium: 'bg-gray-500'
      };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center justify-between">
            
            
            {hasSavedProgress && showTestSelection && (
              <button
                onClick={handleResumeQuiz}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-blue-100 text-blue-600 hover:bg-blue-200 font-medium rounded-lg md:rounded-xl transition-colors text-xs md:text-sm flex items-center gap-1 md:gap-2"
              >
                <Clock className="w-3 h-3 md:w-4 md:h-4" />
                Resume Progress
              </button>
            )}
            
            {quizStarted && !showResults && currentTest && (
              <div className="flex items-center gap-3">
                <div className="bg-white rounded-xl md:rounded-2xl px-3 md:px-4 py-2 md:py-3  border-gray-200">
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                    <div>
                      <div className="text-lg md:text-2xl font-bold text-gray-900">{formatTime(timeLeft)}</div>
                      <div className="text-xs text-gray-500">Time Remaining</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Test Selection Screen */}
        {showTestSelection && (
          <div>
            {hasSavedProgress && (
              <div className="mb-4 md:mb-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl md:rounded-2xl p-3 md:p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 md:gap-3">
                      <Clock className="w-4 h-4 md:w-5 md:h-5 text-yellow-600" />
                      <div>
                        <h3 className="font-medium text-yellow-800 text-sm md:text-base">Saved Progress Available</h3>
                        <p className="text-yellow-700 text-xs md:text-sm">You have an unfinished test. You can resume where you left off.</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleDiscardProgress}
                        className="px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm text-yellow-700 hover:text-yellow-800 hover:bg-yellow-100 rounded-lg md:rounded-xl transition-colors"
                      >
                        Discard
                      </button>
                      <button
                        onClick={handleResumeQuiz}
                        className="px-3 md:px-4 py-1.5 md:py-2 bg-yellow-600 text-white hover:bg-yellow-700 font-medium rounded-lg md:rounded-xl transition-colors text-xs md:text-sm"
                      >
                        Resume Test
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:gap-6">
              {allTests.map((test) => {
                const colors = getTestColorClasses(test.color);
                const IconComponent = test.icon;
                
                return (
                  <div key={test.id} className="bg-white rounded-2xl md:rounded-3xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                    <div className={`p-4 md:p-6 ${colors.bg}`}>
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className={`p-2 md:p-3 rounded-lg md:rounded-xl ${colors.bg}`}>
                          <IconComponent className={`w-6 h-6 md:w-8 md:h-8 ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="font-bold text-base md:text-lg text-gray-900">{test.name}</h3>
                          <p className="text-xs md:text-sm text-gray-600">{test.questionCount} questions</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 md:p-6">
                      <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">{test.description}</p>
                      
                      <div className="space-y-2 md:space-y-4 mb-4 md:mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">Questions:</span>
                          <span className="font-bold text-gray-900">{test.questionCount}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">Time Limit:</span>
                          <span className="font-bold text-gray-900">{test.timeLimit} minutes</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">Difficulty:</span>
                          <span className="font-bold text-gray-900">Mixed</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleTestSelect(test)}
                        className={`w-full py-2 md:py-3 ${colors.button} text-white font-bold rounded-lg md:rounded-xl transition-colors text-sm md:text-base`}
                      >
                        Start Assessment
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            
          </div>
        )}

        {/* Test Introduction Screen */}
        {currentTest && !quizStarted && !showResults && (
          <div className="bg-white rounded-3xl md:rounded-3xl  border-gray-200 p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={handleBackToTests}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm md:text-base"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                Back to Tests
              </button>
              
              <div className={`px-3 py-1 md:px-4 md:py-2 rounded-full ${getTestColorClasses(currentTest.color).bg} ${getTestColorClasses(currentTest.color).text} font-medium text-sm md:text-base`}>
                {currentTest.name}
              </div>
            </div>
            
            <div className="text-center mb-8">
              <div className={`inline-block p-4 md:p-6 ${getTestColorClasses(currentTest.color).bg} rounded-xl md:rounded-2xl mb-4 md:mb-6`}>
                <currentTest.icon className={`w-12 h-12 md:w-16 md:h-16 ${getTestColorClasses(currentTest.color).text}`} />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">{currentTest.name} Assessment</h2>
              <p className="text-gray-600 md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">
                {currentTest.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-4 md:gap-6 mb-8">
              <div className="bg-gray-50 rounded-xl md:rounded-3xl p-4 md:p-6  border-gray-200">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-lg md:rounded-xl flex items-center justify-center">
                    <Target className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm md:text-base">Test Details</h3>
                  </div>
                </div>
                <div className="space-y-2 md:space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm">Questions:</span>
                    <span className="font-bold text-gray-900">{questionsData.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm">Time Limit:</span>
                    <span className="font-bold text-gray-900">{currentTest.timeLimit} minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm">Passing Score:</span>
                    <span className="font-bold text-gray-900">70%</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl md:rounded-3xl p-4 md:p-6  border-gray-200">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-100 rounded-lg md:rounded-xl flex items-center justify-center">
                    <Award className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm md:text-base">Requirements</h3>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                    <span className="text-gray-700 text-sm">Basic knowledge of topic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                    <span className="text-gray-700 text-sm">Focus and attention</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                    <span className="text-gray-700 text-sm">{currentTest.timeLimit} minutes of time</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleStartQuiz}
                className={`px-8 md:px-12 py-3 md:py-4 ${getTestColorClasses(currentTest.color).button} text-white font-bold rounded-xl md:rounded-2xl text-base md:text-lg transition-colors`}
              >
                Start Assessment
              </button>
              {/* <p className="mt-3 text-gray-500 text-sm">Your progress will be automatically saved</p> */}
            </div>
          </div>
        )}

        {/* Quiz Interface - Fixed Height Container */}
        {quizStarted && !showResults && currentTest && (
          <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-180px)]">
            <div className="flex-1 flex flex-col lg:flex-row gap-4 md:gap-6">
              {/* Left Panel - Question Navigation */}
              <div className="lg:w-1/4">
                <div className="bg-white rounded-xl md:rounded-3xl border border-gray-200 p-4 md:p-6 h-full">
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <h3 className="font-bold text-gray-900 text-sm md:text-base">Questions</h3>
                    <button
                      onClick={() => setShowQuestionList(!showQuestionList)}
                      className="p-1 md:p-2 hover:bg-gray-100 rounded-lg md:rounded-xl lg:hidden"
                    >
                      {showQuestionList ? <ChevronUp className="w-4 h-4 md:w-5 md:h-5" /> : <ChevronDown className="w-4 h-4 md:w-5 md:h-5" />}
                    </button>
                  </div>
                  
                  <div className={`${showQuestionList ? 'block' : 'hidden'} lg:block`}>
                    <div className="grid grid-cols-5 md:grid-cols-5 gap-1 md:gap-2 mb-4 md:mb-6">
                      {questionsData.map((_, index) => {
                        const isAnswered = answeredQuestions.has(index);
                        const isCurrent = index === currentQuestion;
                        
                        return (
                          <button
                            key={index}
                            onClick={() => handleJumpToQuestion(index)}
                            className={`w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg flex items-center justify-center text-xs md:text-sm font-medium transition-all ${
                              isCurrent 
                                ? 'bg-blue-600 text-white transform scale-110' 
                                : isAnswered 
                                  ? 'bg-green-500 text-white hover:bg-green-600' 
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {index + 1}
                          </button>
                        );
                      })}
                    </div>
                    
                    <div className="space-y-3 md:space-y-4">
                      <div className="bg-gray-50 rounded-lg md:rounded-xl p-3 md:p-4">
                        <div className="flex items-center justify-between mb-1 md:mb-2">
                          <span className="text-gray-600 text-xs md:text-sm">Progress</span>
                          <span className="font-bold text-gray-900 text-xs md:text-sm">{answeredQuestions.size}/{questionsData.length}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2">
                          <div 
                            className="h-1.5 md:h-2 rounded-full bg-blue-600 transition-all duration-300"
                            style={{ width: `${progressPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={handlePrevious}
                          disabled={currentQuestion === 0}
                          className={`flex-1 py-2 md:py-3 rounded-lg md:rounded-xl font-medium flex items-center justify-center gap-1 md:gap-2 text-xs md:text-sm ${
                            currentQuestion === 0
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
                          Previous
                        </button>
                        
                        <button
                          onClick={handleNext}
                          disabled={currentQuestion === questionsData.length - 1}
                          className={`flex-1 py-2 md:py-3 rounded-lg md:rounded-xl font-medium flex items-center justify-center gap-1 md:gap-2 text-xs md:text-sm ${
                            currentQuestion === questionsData.length - 1
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Next
                          <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel - Question & Options with Scroll */}
              <div className="lg:w-3/4">
                <div className="bg-white rounded-xl md:rounded-3xl border border-gray-200 h-full flex flex-col">
                  {/* Question Header */}
                  <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 md:gap-3">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-lg md:rounded-xl flex items-center justify-center">
                          <span className="font-bold text-blue-600 text-sm md:text-base">{currentQuestion + 1}</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-sm md:text-base">Question {currentQuestion + 1} of {questionsData.length}</h3>
                          <div className="flex items-center gap-1 md:gap-2 mt-0.5">
                            <span className={`px-1.5 py-0.5 md:px-2 md:py-1 rounded-md md:rounded-lg text-xs font-medium ${getDifficultyColor(questionsData[currentQuestion]?.difficulty || 'Medium')}`}>
                              {questionsData[currentQuestion]?.difficulty || 'Medium'}
                            </span>
                            <span className="text-xs text-gray-500">
                              {questionsData[currentQuestion]?.category || 'General'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 md:gap-4">
                        <div className="text-xs text-gray-500 hidden md:block">
                          Auto-saved
                        </div>
                        <button
                          onClick={handleBackToTests}
                          className="px-2 md:px-4 py-1.5 md:py-2 border border-gray-300 text-gray-700 font-medium rounded-lg md:rounded-xl hover:bg-gray-50 transition-colors text-xs md:text-sm"
                        >
                          Exit
                        </button>
                        
                        <button
                          onClick={handleFinishQuiz}
                          className="px-2 md:px-4 py-1.5 md:py-2 bg-red-600 text-white font-medium rounded-lg md:rounded-xl hover:bg-red-700 transition-colors text-xs md:text-sm"
                        >
                          Finish
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Question Content - Scrollable Area */}
                  <div className="flex-1 overflow-y-auto">
                    <div className="p-4 md:p-6">
                      {/* Question Text */}
                      <div className="mb-6 md:mb-8">
                        <h2 className="text-base md:text-xl font-medium text-gray-800 leading-relaxed">
                          {questionsData[currentQuestion]?.question}
                        </h2>
                      </div>

                      {/* Options */}
                      <div className="space-y-2 md:space-y-3">
                        {questionsData[currentQuestion]?.options.map((option, index) => {
                          const isSelected = selectedAnswers[currentQuestion] === index;
                          const isCorrect = index === questionsData[currentQuestion]?.correctAnswer;
                          
                          let optionClass = "p-3 md:p-4 rounded-lg md:rounded-xl border transition-all cursor-pointer ";
                          
                          if (isAnswered) {
                            if (isCorrect) {
                              optionClass += "bg-green-50 border-green-200 text-green-800";
                            } else if (isSelected && !isCorrect) {
                              optionClass += "bg-red-50 border-red-200 text-red-800";
                            } else {
                              optionClass += "bg-gray-50 border-gray-200 text-gray-700";
                            }
                          } else {
                            optionClass += "bg-white border-gray-300 hover:border-blue-400 hover:bg-blue-50";
                          }
                          
                          return (
                            <div
                              key={index}
                              className={optionClass}
                              onClick={() => !isAnswered && handleAnswerSelect(index)}
                            >
                              <div className="flex items-center">
                                <div className={`flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-md md:rounded-lg border-2 flex items-center justify-center mr-3 md:mr-4 ${
                                  isAnswered 
                                    ? isCorrect 
                                      ? "border-green-500 bg-green-100" 
                                      : isSelected 
                                        ? "border-red-500 bg-red-100" 
                                        : "border-gray-400 bg-gray-100"
                                    : "border-gray-300"
                                }`}>
                                  <span className={`font-medium text-xs md:text-sm ${
                                    isAnswered 
                                      ? isCorrect 
                                        ? "text-green-600" 
                                        : isSelected 
                                          ? "text-red-600" 
                                          : "text-gray-500"
                                      : "text-gray-600"
                                  }`}>
                                    {String.fromCharCode(65 + index)}
                                  </span>
                                </div>
                                <div className="flex-grow text-sm md:text-base">{option}</div>
                                
                                {isAnswered && isCorrect && (
                                  <div className="flex-shrink-0 ml-2 md:ml-4">
                                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-green-500" />
                                  </div>
                                )}
                                
                                {isAnswered && isSelected && !isCorrect && (
                                  <div className="flex-shrink-0 ml-2 md:ml-4">
                                    <XCircle className="w-5 h-5 md:w-6 md:h-6 text-red-500" />
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      {isAnswered && questionsData[currentQuestion]?.explanation && (
                        <div className="mt-6 md:mt-8">
                          <div 
                            className="p-3 md:p-4 bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl cursor-pointer"
                            onClick={() => setShowExplanation(!showExplanation)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 md:gap-3">
                                <Info className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                                <span className="font-medium text-blue-700 text-sm md:text-base">
                                  {showExplanation ? 'Hide Explanation' : 'View Detailed Explanation'}
                                </span>
                              </div>
                              {showExplanation ? (
                                <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                              ) : (
                                <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                              )}
                            </div>
                            
                            {showExplanation && (
                              <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-blue-200">
                                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                                  {questionsData[currentQuestion].explanation}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Navigation Footer */}
                  <div className="px-4 md:px-6 py-3 md:py-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="text-xs md:text-sm text-gray-600">
                        {isAnswered ? (
                          <span className="flex items-center gap-1 md:gap-2">
                            {selectedAnswers[currentQuestion] === questionsData[currentQuestion]?.correctAnswer ? (
                              <>
                                <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                                <span className="text-green-600">Correct Answer</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3 h-3 md:w-4 md:h-4 text-red-500" />
                                <span className="text-red-600">Incorrect Answer</span>
                              </>
                            )}
                          </span>
                        ) : (
                          "Select an answer to continue"
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2 md:gap-4">
                        <button
                          onClick={handlePrevious}
                          disabled={currentQuestion === 0}
                          className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl font-medium text-xs md:text-sm ${
                            currentQuestion === 0
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
                          Previous
                        </button>
                        
                        <button
                          onClick={handleNext}
                          disabled={currentQuestion === questionsData.length - 1}
                          className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl font-medium text-xs md:text-sm ${
                            currentQuestion === questionsData.length - 1
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Next
                          <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Screen */}
        {showResults && currentTest && (
          <div className="bg-white rounded-xl md:rounded-3xl border border-gray-200 overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6 md:mb-8">
                <button
                  onClick={handleBackToTests}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm md:text-base"
                >
                  <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                  Back to Tests
                </button>
                
                <div className={`px-3 py-1 md:px-4 md:py-2 rounded-full ${getTestColorClasses(currentTest.color).bg} ${getTestColorClasses(currentTest.color).text} font-medium text-sm md:text-base`}>
                  {currentTest.name}
                </div>
              </div>
              
              <div className="text-center mb-6 md:mb-8">
                <div className="inline-block p-4 md:p-6 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl md:rounded-2xl mb-4 md:mb-6">
                  <Trophy className="w-12 h-12 md:w-16 md:h-16 text-white" />
                </div>
                
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Assessment Completed!</h2>
                <p className="text-gray-600 text-sm md:text-base">
                  You have completed the {currentTest.name} assessment
                </p>
                
                {/* Score Display */}
                <div className="max-w-md mx-auto mb-6 md:mb-8">
                  <div className="mb-4 md:mb-6">
                    <div className={`text-3xl md:text-5xl font-bold mb-1 md:mb-2 ${getResultColor()}`}>
                      {score}/{questionsData.length}
                    </div>
                    <div className="text-lg md:text-2xl font-medium text-gray-600">
                      {questionsData.length > 0 ? ((score / questionsData.length) * 100).toFixed(1) : 0}% Correct
                    </div>
                  </div>
                  
                  <div className="w-full h-2 md:h-3 bg-gray-200 rounded-full">
                    <div
                      style={{ width: `${questionsData.length > 0 ? (score / questionsData.length) * 100 : 0}%` }}
                      className="h-2 md:h-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500"
                    ></div>
                  </div>
                  
                  <div className={`text-lg md:text-xl font-bold mt-4 md:mt-6 ${getResultColor()}`}>
                    {getResultMessage()}
                  </div>
                </div>
              </div>
              
              {/* Performance Summary */}
              <div className="mb-8 md:mb-10">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6 pb-3 md:pb-4 border-b border-gray-200">
                  Performance Summary
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                  <div className="bg-blue-50 rounded-xl md:rounded-2xl p-4 border border-blue-200">
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 md:w-6 md:h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900">{score}</div>
                        <div className="text-xs md:text-sm text-gray-600">Correct Answers</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-red-50 rounded-xl md:rounded-2xl p-4 border border-red-200">
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-red-100 flex items-center justify-center">
                        <XCircle className="w-4 h-4 md:w-6 md:h-6 text-red-600" />
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900">{questionsData.length - score}</div>
                        <div className="text-xs md:text-sm text-gray-600">Incorrect Answers</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-xl md:rounded-2xl p-4 border border-green-200">
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-green-100 flex items-center justify-center">
                        <Target className="w-4 h-4 md:w-6 md:h-6 text-green-600" />
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900">{answeredQuestions.size}</div>
                        <div className="text-xs md:text-sm text-gray-600">Questions Attempted</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl md:rounded-2xl p-4 border border-purple-200">
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                        <Timer className="w-4 h-4 md:w-6 md:h-6 text-purple-600" />
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900">{formatTime(currentTest.timeLimit * 60 - timeLeft)}</div>
                        <div className="text-xs md:text-sm text-gray-600">Time Used</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Topic-wise Performance */}
                {currentTest && questionsData.length > 0 && (
                  <div className="mb-8 md:mb-10">
                    <h4 className="font-bold text-base md:text-lg mb-3 md:mb-4 text-gray-800">Topic Performance</h4>
                    <div className="space-y-3 md:space-y-4">
                      {Array.from(new Set(questionsData.map(q => q.category))).map((category, index) => {
                        const categoryQuestions = questionsData.filter(q => q.category === category);
                        const correctInCategory = categoryQuestions.filter((q, i) => {
                          const globalIndex = questionsData.findIndex(qq => qq.id === q.id);
                          return selectedAnswers[globalIndex] === q.correctAnswer;
                        }).length;
                        
                        const percentage = categoryQuestions.length > 0 ? (correctInCategory / categoryQuestions.length) * 100 : 0;
                        
                        const colorClasses = [
                          'bg-blue-500',
                          'bg-green-500',
                          'bg-purple-500',
                          'bg-yellow-500',
                          'bg-red-500',
                          'bg-indigo-500'
                        ];
                        
                        return (
                          <div key={category} className="bg-gray-50 rounded-lg md:rounded-xl p-3 md:p-4 border border-gray-200">
                            <div className="flex justify-between items-center mb-1 md:mb-2">
                              <div className="font-medium text-gray-800 text-sm md:text-base">{category}</div>
                              <div className="text-xs md:text-sm font-medium">
                                <span className="text-gray-700">{correctInCategory}/{categoryQuestions.length}</span>
                                <span className="ml-1 md:ml-2 text-gray-600">({percentage.toFixed(0)}%)</span>
                              </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2">
                              <div
                                style={{ width: `${percentage}%` }}
                                className={`h-1.5 md:h-2 rounded-full ${colorClasses[index % colorClasses.length]}`}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 pt-6 md:pt-8 border-t border-gray-200">
                  <button
                    onClick={handleResetQuiz}
                    className={`px-6 md:px-8 py-2 md:py-3 ${getTestColorClasses(currentTest.color).button} text-white font-bold rounded-lg md:rounded-xl hover:opacity-90 transition-colors flex items-center justify-center gap-1 md:gap-2 text-sm md:text-base`}
                  >
                    <RefreshCw className="w-3 h-3 md:w-4 md:h-4" />
                    Retake Test
                  </button>
                  
                  <button
                    onClick={() => window.print()}
                    className="px-6 md:px-8 py-2 md:py-3 border border-gray-300 text-gray-700 font-bold rounded-lg md:rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-1 md:gap-2 text-sm md:text-base"
                  >
                    <Download className="w-3 h-3 md:w-4 md:h-4" />
                    Print Results
                  </button>
                  
                  <button
                    onClick={handleBackToTests}
                    className="px-6 md:px-8 py-2 md:py-3 border border-gray-300 text-gray-700 font-bold rounded-lg md:rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-1 md:gap-2 text-sm md:text-base"
                  >
                    <Home className="w-3 h-3 md:w-4 md:h-4" />
                    All Tests
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        
      </div>
    </div>
  );
}