
        /* ================================ */
        /* --- NAVBAR LOGIC              -- */
        /* ================================ */
        const mainNav   = document.getElementById('mainNav');
        const hamburger = document.getElementById('hamburger');
        const navMenu   = document.getElementById('navMenu');

        // Sticky navbar on scroll
        window.addEventListener('scroll', () => {
            mainNav.classList.toggle('sticky', window.scrollY > 50);
        });

        // Mobile menu toggle
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });

        // Close mobile menu on nav-link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.querySelector('i').classList.add('fa-bars');
                hamburger.querySelector('i').classList.remove('fa-times');
            });
        });

        /* ================================ */
        /* --- SMOOTH SCROLL             -- */
        /* ================================ */
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
            });
        });

        /* ================================ */
        /* --- SCROLL REVEAL (Observer)  -- */
        /* ================================ */
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        /* ================================ */
        /* --- SCROLL REVEAL (Portfolio) -- */
        /* ================================ */
        function reveal() {
            var reveals = document.querySelectorAll(".reveal");
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight   = window.innerHeight;
                var elementTop     = reveals[i].getBoundingClientRect().top;
                var elementVisible = 100;
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add("active");
                }
            }
        }

        window.addEventListener("scroll", reveal);

        /* ================================ */
        /* --- COUNTER ANIMATION         -- */
        /* ================================ */
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el       = entry.target;
                    const endValue = parseInt(el.getAttribute('data-target'));
                    animateCounter(el, 0, endValue, 2000);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 1 });

        document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

        function animateCounter(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const current  = Math.floor(progress * (end - start) + start);
                obj.innerHTML  = (end === 95) ? current + "%" : current;
                if (progress < 1) window.requestAnimationFrame(step);
            };
            window.requestAnimationFrame(step);
        }

        /* ================================ */
        /* --- PORTFOLIO DATA            -- */
        /* ================================ */
        const portfolioData = [
            { id: 1, category: 'web',      title: 'Enterprise Analytics Dashboard', year: '2024', tags: ['React', 'TypeScript', 'Node.js'],  desc: 'Real-time data visualization platform for enterprise clients.',                img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', badge: 'Featured'     },
            { id: 2, category: 'mobile',   title: 'Fitness Tracking Application',   year: '2024', tags: ['Flutter', 'Firebase', 'UI/UX'],    desc: 'Health and workout tracking mobile app with real-time analytics.',          img: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=600&q=80', badge: ''             },
            { id: 3, category: 'branding', title: 'Tech Startup Brand Identity',    year: '2023', tags: ['Logo Design', 'Brand Guide'],      desc: 'Complete brand system including logo, packaging, and guidelines.',          img: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=600&q=80', badge: 'Award Winner' },
            { id: 4, category: 'uiux',     title: 'Cloud-Based SaaS Platform',      year: '2024', tags: ['Figma', 'Prototyping'],            desc: 'User interface design for a scalable cloud infrastructure management tool.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', badge: ''             },
            { id: 5, category: 'web',      title: 'Multi-Vendor E-commerce',        year: '2023', tags: ['Next.js', 'Shopify', 'GraphQL'],   desc: 'A robust online marketplace with complex vendor management.',               img: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=600&q=80', badge: ''             },
            { id: 6, category: 'mobile',   title: 'Digital Banking Solution',       year: '2024', tags: ['React Native', 'Biometrics'],      desc: 'Secure mobile banking experience with AI-driven insights.',                 img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80', badge: 'Featured'     },
            { id: 7, category: 'web',      title: 'Property Listing Platform',      year: '2023', tags: ['Node.js', 'Maps API'],             desc: 'Real estate portal with advanced search and map integration.',              img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80', badge: ''             },
            { id: 8, category: 'branding', title: 'Restaurant Chain Rebrand',       year: '2023', tags: ['Print Design', 'Packaging'],       desc: 'Refreshing the visual identity for a national gourmet food chain.',         img: 'https://images.unsplash.com/photo-1600880210119-7591df4272a5?auto=format&fit=crop&w=600&q=80', badge: ''             },
            { id: 9, category: 'uiux',     title: 'Patient Management Portal',      year: '2023', tags: ['Sketch', 'User Testing'],          desc: 'Streamlined healthcare interface for doctors and medical staff.',           img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80', badge: ''             }
        ];

        const portfolioGrid = document.getElementById('portfolioGrid');

        /* --- RENDER CARDS --- */
        function displayPortfolio(filter = 'all') {
            portfolioGrid.innerHTML = '';

            portfolioData.forEach(item => {
                if (filter === 'all' || item.category === filter) {
                    const card = document.createElement('div');
                    card.className = 'portfolio-card reveal active';
                    card.setAttribute('data-category', item.category);

                    const tagsHTML  = item.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
                    const badgeHTML = item.badge ? `<div class="card-badge">${item.badge}</div>` : '';

                    card.innerHTML = `
                        <div class="card-img-wrapper">
                            <img src="${item.img}" alt="${item.title}">
                            ${badgeHTML}
                        </div>
                        <div class="card-content">
                            <div class="meta-row">
                                <span>${item.category.replace('uiux', 'UI/UX Design')}</span>
                                <span>${item.year}</span>
                            </div>
                            <h3 class="card-title">${item.title}</h3>
                            <p class="card-desc">${item.desc}</p>
                            <div class="tag-workcontainer">${tagsHTML}</div>
                            <a href="#" class="view-link">View Case Study <i class="fa-solid fa-arrow-right"></i></a>
                        </div>
                    `;
                    portfolioGrid.appendChild(card);
                }
            });
        }

        /* --- FILTER LOGIC --- */
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter');

                portfolioGrid.style.opacity   = '0';
                portfolioGrid.style.transform = 'translateY(10px)';

                setTimeout(() => {
                    displayPortfolio(filterValue);
                    portfolioGrid.style.opacity   = '1';
                    portfolioGrid.style.transform = 'translateY(0)';
                }, 300);
            });
        });

        /* --- INIT --- */
        displayPortfolio();
        reveal();