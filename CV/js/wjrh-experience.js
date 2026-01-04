if (!window.M_JAN) {
    var M_JAN = 0;
    var M_FEB = M_JAN + 1;
    var M_MAR = M_JAN + 2;
    var M_APR = M_JAN + 3;
    var M_MAY = M_JAN + 4;
    var M_JUN = M_JAN + 5;
    var M_JUL = M_JAN + 6;
    var M_AUG = M_JAN + 7;
    var M_SEP = M_JAN + 8;
    var M_OCT = M_JAN + 9;
    var M_NOV = M_JAN + 10;
    var M_DEC = M_JAN + 11;
}

var info = {
    "name": ["Warren", "Jason"],
    "lastName": ["Román", "Hernández"],
    "birthDate": { "year": 1990, "month": M_OCT, "day": 4 },
    "profileImage": "https://media.licdn.com/dms/image/v2/C4E03AQEExhyzd1mfPg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1565009748093?e=1768435200&v=beta&t=egcwx6e9ca1hJbVV-h0HkhTxILqL3Mz08ULlj-mFFE8",
    "profileImageAlt": "https://blogger.googleusercontent.com/img/a/AVvXsEjcBxQFaQV_lNcPTzUM17xW00aCji1sRDZHNE9rKCNXUhBdR7c1V9qkwgnmOXUqeIySUBWt0AxrCyFs-A9Idq46cpC6p41nTDTHlVTpUO6_G2mk_ifzIp-66cz2kb9OJEGLR0x1jNbKNYDHPb6WM0IUVKojhJZCrTL9I_03MLmq1FC7tNS7Uewutl9k4w",
    "Titles": [
        {
            "Name": "ICT/IT engineer"
        }
    ],
    "Certifications": [
        {
            "Name": "(ICECCT) Instructor"
        },
        {
            "Name": "Microsoft Specialist: Programming in HTML5 with JavaScript and CSS3",
            "CertificationId": "13299230"
        }
    ],
    "ContactInfo": [
        /*{
            "Type": "phone",
            "Value": "(+52) ## #### ####"
        },
        {
            "Type": "mail",
            "Value": "#####@####.com"
        }*/
    ],
    "Knowledge": [
        {
            "Name": "TFVC",
            "level": "Advanced",
            "tags": ["Repository management software"]
        },
        {
            "Name": "Windows Forms",
            "level": "Advanced",
            "tags": ["Frontend", "Desktop", "Middleware"]
        },
        {
            "Name": "RIA",
            "level": "Advanced",
            "tags": ["Frontend", "Desktop", "Middleware", "Web"]
        },
        {
            "Name": "SQLSERVER",
            "level": "Advanced",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "Atlassian Confluence",
            "level": "Advanced",
            "tags": ["Management"]
        },
        {
            "Name": "Visual Studio",
            "level": "Advanced",
            "tags": ["Frontend", "Backend", "IDE", "Desktop", "Middleware", "Web"]
        },
        {
            "Name": "WPF",
            "level": "Advanced",
            "tags": ["Frontend", "Desktop", "Middleware"]
        },
        {
            "Name": "Javascript",
            "level": "Advanced",
            "tags": ["Frontend", "Desktop", "Scripting", "Web"]
        },
        {
            "Name": "XML/XSD",
            "level": "Advanced",
            "tags": ["Document", "Service"]
        },
        {
            "Name": "Atlassian Jira",
            "level": "Advanced",
            "tags": ["Management"]
        },
        {
            "Name": ".NET",
            "level": "Advanced",
            "tags": ["Frontend", "Backend", "Desktop", "Middleware", "Web"]
        },
        {
            "Name": "WEBAPI",
            "level": "Advanced",
            "tags": ["Backend", "Middleware", "Web"]
        },
        {
            "Name": "CSS3",
            "level": "Advanced",
            "tags": ["Frontend", "Desktop", "Scripting", "Web"]
        },
        {
            "Name": "Soap UI",
            "level": "Advanced",
            "tags": ["Testing"]
        },
        {
            "Name": "HipChat/Slack",
            "level": "Advanced",
            "tags": ["Management"]
        },
        {
            "Name": "C#",
            "level": "Advanced",
            "tags": ["Frontend", "Backend", "Desktop", "Middleware", "Web"]
        },
        {
            "Name": "MVC",
            "level": "Advanced",
            "tags": ["Frontend", "Backend", "Desktop", "Middleware", "Web"]
        },
        {
            "Name": "JQUERY",
            "level": "Advanced",
            "tags": ["Frontend", "Backend", "Desktop", "Middleware", "Web"]
        },
        {
            "Name": "Postman",
            "level": "Advanced",
            "tags": ["Testing"]
        },
        {
            "Name": "Bitbucket",
            "level": "Advanced",
            "tags": ["Repository management software"]
        },
        {
            "Name": "Visual Basic",
            "level": "Advanced",
            "tags": ["Scripting", "Office", "Document"]
        },
        {
            "Name": "Visual Basic 6",
            "level": "Advanced",
            "tags": ["Desktop", "Scripting", "Office", "Document"]
        },
        {
            "Name": "Source Tree",
            "level": "Advanced",
            "tags": ["Repository management software"]
        },
        {
            "Name": "AI Agent for IDE",
            "level": "Intermediate",
            "tags": ["IDE", "IA"]
        },
        {
            "Name": "iText",
            "level": "Intermediate",
            "tags": ["PDF", "Document"]
        },
        {
            "Name": "GIT",
            "level": "Intermediate",
            "tags": ["Repository management software"]
        },
        {
            "Name": "Azure",
            "level": "Intermediate",
            "tags": ["DevOps"]
        },
        {
            "Name": "BOOTSTRAP",
            "level": "Intermediate",
            "tags": ["Frontend", "Web"]
        },
        {
            "Name": "MySQL",
            "level": "Intermediate",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "PDF",
            "level": "Intermediate",
            "tags": ["PDF", "Document"]
        },
        {
            "Name": "Eclipse",
            "level": "Intermediate",
            "tags": ["Frontend", "IDE", "Desktop"]
        },
        {
            "Name": "JAVA (JSP)",
            "level": "Intermediate",
            "tags": ["Frontend", "Backend", "Middleware", "Web"]
        },
        {
            "Name": "HTML5",
            "level": "Intermediate",
            "tags": ["Frontend", "Desktop", "Web"]
        },
        {
            "Name": "MariaDB",
            "level": "Intermediate",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "RTF",
            "level": "Intermediate",
            "tags": ["Document"]
        },
        {
            "Name": "Java",
            "level": "Intermediate",
            "tags": ["Frontend", "Backend", "Middleware", "Desktop"]
        },
        {
            "Name": "WCF",
            "level": "Intermediate",
            "tags": ["Backend", "Middleware"]
        },
        {
            "Name": "Ext JS",
            "level": "Intermediate",
            "tags": ["Frontend", "Desktop", "Scripting", "Web"]
        },
        {
            "Name": "ACCESS",
            "level": "Intermediate",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "DirectX",
            "level": "Intermediate",
            "tags": ["Desktop", "Gaming"]
        },
        {
            "Name": "J#",
            "level": "Intermediate",
            "tags": ["Frontend", "Backend", "Desktop", "Middleware"]
        },
        {
            "Name": "MS Office",
            "level": "Intermediate",
            "tags": ["Office", "Document"]
        },
        {
            "Name": "HTA",
            "level": "Intermediate",
            "tags": ["Frontend", "Desktop", "Scripting", "Testing"]
        },
        {
            "Name": "Apache",
            "level": "Intermediate",
            "tags": ["Server", "Service"]
        },
        {
            "Name": "Trello",
            "level": "Intermediate",
            "tags": ["Managment"]
        },
        {
            "Name": "Xamarin",
            "level": "Intermediate",
            "tags": ["Frontend", "Mobile", "Middleware"]
        },
        {
            "Name": "Bugzilla",
            "level": "Basic",
            "tags": ["Testing"]
        },
        {
            "Name": "PROGRESS",
            "level": "Basic",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "PHP",
            "level": "Basic",
            "tags": ["Frontend", "Backend", "Middleware", "Web"]
        },
        {
            "Name": "Tomcat",
            "level": "Basic",
            "tags": ["Server", "Service"]
        },
        {
            "Name": "Oracle",
            "level": "Basic",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "HP Quality Center",
            "level": "Basic",
            "tags": ["Testing"]
        },
        {
            "Name": "QADEE",
            "level": "Basic",
            "tags": ["Backend", "Middleware", "DB"]
        },
        {
            "Name": "Angular",
            "level": "Basic",
            "tags": ["Frontend", "Web"]
        },
        {
            "Name": "Bluemix",
            "level": "Basic",
            "tags": ["Server", "Service", "Api Management"]
        },
        {
            "Name": "Gimp",
            "level": "Basic",
            "tags": ["Document"]
        },
        {
            "Name": "LoadUI",
            "level": "Basic",
            "tags": ["Testing"]
        },
        {
            "Name": "LLamaSharp",
            "level": "Basic",
            "tags": ["IA"]
        },
        {
            "Name": "C",
            "level": "Basic",
            "tags": ["Desktop", "Gaming"]
        },
        {
            "Name": "C++",
            "level": "Basic",
            "tags": ["Desktop", "Gaming"]
        }
    ],
    "Timeline": [
        {
            "Name": "Axen - Neoris/Cemex",
            "description": "Developer",
            "periods": [
                {
                    "from": { "year": 2017, "month": M_JAN, "day": 1 },
                    "to": { "year": 2025, "month": M_DEC, "day": 31 }
                }
            ],
            "bullets": [
                {
                    "Name": "API REST Development"
                },
                {
                    "Name": "Service Infrastructure Development"
                },
                {
                    "Name": "Service Component Development"
                },
                {
                    "Name": "Reusable Service Package Development"
                },
                {
                    "Name": "Web Job Development"
                },
                {
                    "Name": "Stored Procedure Development"
                },
                {
                    "Name": "PDF Document Template Service Development"
                },
                {
                    "Name": "Business Solution Development for Emerging Use Cases"
                },
                {
                    "Name": "Testing Solution Development for non-optimal Environments"
                },
                {
                    "Name": "Continuous Integration Pipeline Development"
                },
                {
                    "Name": "DevOps Support"
                },
                {
                    "Name": "Country Implementation Support"
                },
                {
                    "Name": "Component Migration to .NET 8"
                },
                {
                    "Name": "Development Team Leadership"
                },
                {
                    "Name": "Progress Management/Coordination"
                },
                {
                    "Name": "Solution Analysis and Design"
                },
                {
                    "Name": "Deployment Certifications"
                },
                {
                    "Name": "Analysis and coordination of teams for the implementation of defined processes."
                },
                {
                    "Name": "Definition of technical solutions."
                },
                {
                    "Name": "Proof of concept for AI-powered services."
                }
            ]
        },
        {
            "Name": "Axen - Lamosa",
            "description": "Developer",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_AUG, "day": 1 },
                    "to": { "year": 2016, "month": M_OCT, "day": 31 }
                }
            ],
            "bullets": [
                {
                    "Name": "Web developer"
                }
            ]
        },
        {
            "Name": "Axen",
            "description": "Developer",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_MAY, "day": 1 },
                    "to": { "year": 2016, "month": M_JUL, "day": 31 }
                }
            ],
            "bullets": [
                {
                    "Name": "Mobile app developer"
                },
                {
                    "Name": "Data analysis and data integration"
                },
                {
                    "Name": "Unit testing"
                },
                {
                    "Name": "Project presentation"
                }
            ]
        },
        {
            "Name": "Axen - Caintra",
            "description": "Developer",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_FEB, "day": 1 },
                    "to": { "year": 2016, "month": M_MAR, "day": 31 }
                }
            ],
            "bullets": [
                {
                    "Name": "Develop desktop app to merge and update user resources"
                },
                {
                    "Name": "Unit testing"
                },
                {
                    "Name": "QA testing"
                }
            ]
        },
        {
            "Name": "Axen - Neoris",
            "description": "Developer",
            "periods": [
                {
                    "from": { "year": 2014, "month": M_AUG, "day": 1 },
                    "to": { "year": 2016, "month": M_JAN, "day": 1 }
                }
            ],
            "bullets": [
                {
                    "Name": "Desktop developer"
                },
                {
                    "Name": "Web developer"
                },
                {
                    "Name": "Unit testing"
                },
                {
                    "Name": "Technological modernization by migrating critical components"
                },
                {
                    "Name": "Developing multilingual tools for technological modernization"
                }
            ]
        },
        {
            "Name": "Axen - Home Depot",
            "description": "Developer",
            "periods": [
                {
                    "from": { "year": 2014, "month": M_APR, "day": 1 },
                    "to": { "year": 2014, "month": M_JUL, "day": 31 }
                }
            ],
            "bullets": [
                {
                    "Name": "Developing a tool for integration and comparison of certificates"
                },
                {
                    "Name": "Unit testing"
                }
            ]
        },
        {
            "Name": "Axen - Eisberg",
            "description": "QA Engineer",
            "periods": [
                {
                    "from": { "year": 2014, "month": M_FEB, "day": 1 },
                    "to": { "year": 2014, "month": M_MAR, "day": 31 }
                }
            ],
            "bullets": [
                {
                    "Name": "Desktop GUI testing"
                },
                {
                    "Name": "Mobile IPAD testing"
                }
            ]
        }
    ],
    "Experience": [
        {
            "Name": ".NET",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_OCT, "day": 15 } ,
                    "to": { "today": true }
                },
                {
                    "from": { "year": 2014, "month": M_JUL, "day": 15 },
                    "to": { "year": 2015, "month": M_JAN, "day": 1 }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": ".NET Technical Lead",
            "periods": [
                {
                    "from": { "year": 2022, "month": M_FEB, "day": 1 },
                    "to": { "year": 2025, "month": M_DEC, "day": 31 }
                }
            ],
            "Type": "Administrative"
        },
        {
            "Name": "Stored Procedures",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_OCT, "day": 15 },
                    "to": { "today": true }
                },
                {
                    "from": { "year": 2014, "month": M_JUL, "day": 15 },
                    "to": { "year": 2014, "month": M_NOV, "day": 15 }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "Repository management software",
            "periods": [
                {
                    "from": { "year": 2017, "month": M_AUG, "day": 15 },
                    "to": { "today": true }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "Continuous integration",
            "periods": [
                {
                    "from": { "year": 2017, "month": M_AUG, "day": 15 },
                    "to": { "today": true }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "Using Scrum",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_OCT, "day": 15 },
                    "to": { "today": true }
                }
            ],
            "Type": "Administrative"
        },
        {
            "Name": "Using Kanban",
            "periods": [
                {
                    "from": { "year": 2019, "month": M_AUG, "day": 1 },
                    "to": { "today": true }
                }
            ],
            "Type": "Administrative"
        },
        {
            "Name": "Critical path method",
            "periods": [
                {
                    "from": { "year": 2019, "month": M_AUG, "day": 1 },
                    "to": { "today": true }
                }
            ],
            "Type": "Administrative"
        },
        {
            "Name": "Automated testing",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_OCT, "day": 15 },
                    "to": { "year": 2019, "month": M_APR, "day": 15 }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "AI development",
            "periods": [
                {
                    "from": { "year": 2025, "month": M_APR, "day": 28 },
                    "to": { "year": 2025, "month": M_OCT, "day": 5 }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "Web development",
            "periods": [
                {
                    "from": { "year": 2025, "month": M_MAR, "day": 6 },
                    "to": { "year": 2025, "month": M_DEC, "day": 19 }
                },
                {
                    "from": { "year": 2016, "month": M_JUL, "day": 1 },
                    "to": { "year": 2016, "month": M_OCT, "day": 15 }
                },
                {
                    "from": { "year": 2014, "month": M_JUL, "day": 15 },
                    "to": { "year": 2015, "month": M_JAN, "day": 1 }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "Mobile app development",
            "periods": [
                {
                    "from": { "year": 2016, "month": M_OCT, "day": 15 },
                    "to": { "year": 2017, "month": M_AUG, "day": 15 }
                },
                {
                    "from": { "year": 2016, "month": M_MAY, "day": 1 },
                    "to": { "year": 2016, "month": M_JUL, "day": 1 }
                }
            ],
            "Type": "Technical"
        },
        {
            "Name": "Quality assurance",
            "periods": [
                {
                    "from": { "year": 2014, "month": M_JAN, "day": 1 },
                    "to": { "year": 2015, "month": M_JAN, "day": 1 }
                }
            ],
            "Type": "Technical"
        }
    ]
}
