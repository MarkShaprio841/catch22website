const characters = [
    {
        name: 'Yossarian, J.',
        role: 'Captain – B-25 Bombardier',
        status: 'ACTIVE / NON-COMPLIANT',
        dogTag: {
            front: [
                'YOSSARIAN, J.',
                '0-123-4567 CAPT',
                'USAAF',
                '256TH SQUADRON'
            ],
            back: [
                'SURVIVAL PRIORITY: PARAMOUNT',
                'MENTAL STATE: UNSTABLE (LOGICAL)',
                'CORE VALUE: SELF-PRESERVATION',
                'NOTE: EMBRACES CATCH-22'
            ]
        },
        profile: {
            assessment: 'Subject is an Assyrian-American bombardier who is convinced the military is trying to kill him. He is a rational actor in an irrational system, using logic to expose the absurdity of war. His primary motivation is survival, and he actively seeks ways to avoid flying missions.',
            tags: ['Rational', 'Non-compliant', 'Cynical', 'Anti-hero'],
            risk: 'RISK: HIGH (SYSTEMIC)'
        },
        incidents: [
            'Repeatedly fakes illness to avoid combat missions.',
            'Sabotages his own intercom system during a mission.',
            'Walks backwards naked in protest of the rising number of missions.',
            'Tries to get declared insane to be grounded, but is thwarted by Catch-22.'
        ],
        evidence: [
            { quote: '"The enemy is anybody who\'s going to get you killed, no matter which side he\'s on."', source: 'Chapter 12' },
            { quote: '"Let somebody else get killed."', source: 'Chapter 1' }
        ],
        missions: ['Mission over Avignon', 'Hospital rotations', 'Pianosa'],
        metrics: {
            obedience: 10,
            survival: 95,
            faith: 5
        }
    },
    {
        name: 'Milo Minderbinder',
        role: 'First Lieutenant – Mess Officer',
        status: 'CIVILIAN / STRUCTURAL THREAT',
        dogTag: {
            front: [
                'MINDERBINDER, M.',
                '0-789-1234 1LT',
                'USAAF',
                'M&M ENTERPRISES'
            ],
            back: [
                'SURVIVAL PRIORITY: PROFIT',
                'MENTAL STATE: HYPER-RATIONAL (CAPITALIST)',
                'CORE VALUE: THE SYNDICATE',
                'NOTE: WILL BOMB OWN BASE FOR PROFIT'
            ]
        },
        profile: {
            assessment: 'Subject is a hyper-capitalist mess officer who has created a global syndicate, M&M Enterprises. He prioritizes profit above all else, including the lives of his fellow soldiers. He is a master of supply and demand, and his syndicate is involved in everything from trading cotton to bombing his own squadron.',
            tags: ['Hyper-capitalist', 'Amoral', 'Opportunistic', 'Syndicate'],
            risk: 'RISK: EXTREME (ECONOMIC)'
        },
        incidents: [
            'Establishes M&M Enterprises, a global syndicate.',
            'Contracts with the Germans to bomb his own base for a profit.',
            'Replaces morphine in first-aid kits with worthless notes.',
            'Becomes the mayor of several Italian towns.'
        ],
        evidence: [
            { quote: '"What\'s good for M&M Enterprises is good for the country."', source: 'Chapter 24' },
            { quote: '"I\'m a syndicate. I\'m a cartel."', source: 'Chapter 24' }
        ],
        missions: ['Syndicate expansion', 'Trading with the enemy', 'Bombing of Orvieto'],
        metrics: {
            obedience: 40,
            survival: 80,
            faith: 100 // Faith in the system of profit
        }
    },
    {
        name: 'Major Major Major Major',
        role: 'Major – Squadron Commander',
        status: 'ACTIVE / ISOLATED',
        dogTag: {
            front: [
                'MAJOR, M. M. M.',
                '0-456-7890 MAJ',
                'USAAF',
                '256TH SQUADRON'
            ],
            back: [
                'SURVIVAL PRIORITY: AVOIDANCE',
                'MENTAL STATE: ANXIOUS / DEPRESSED',
                'CORE VALUE: CONFORMITY',
                'NOTE: ONLY SEES PERSONNEL IN HIS OFFICE WHEN HE IS NOT THERE'
            ]
        },
        profile: {
            assessment: 'Subject is a reclusive and anxious squadron commander who was promoted to Major by an IBM machine with a sense of humor. He is terrified of human contact and spends his days in his office, only seeing people when he is not there. He is a symbol of the arbitrary and absurd nature of military bureaucracy.',
            tags: ['Bureaucratic', 'Anxious', 'Isolated', 'Absurdist'],
            risk: 'RISK: LOW (INEFFECTUAL)'
        },
        incidents: [
            'Promoted to Major by an IBM machine.',
            'Develops a system to avoid meeting with anyone in his squadron.',
            'Signs documents "Washington Irving" as a form of rebellion.',
            'Becomes a recluse in his trailer.'
        ],
        evidence: [
            { quote: '"He was a militant idealist who crusaded zealously for peace, decency, justice, and the other things that were no good."', source: 'Chapter 9' },
            { quote: '"From now on, I\'m thinking of myself as Major --- de Coverley."', source: 'Chapter 9' }
        ],
        missions: ['Squadron command', 'Bureaucratic absurdity', 'Isolation'],
        metrics: {
            obedience: 80,
            survival: 20,
            faith: 10
        }
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const rosterList = document.getElementById('roster-list');
    const subjectInfo = document.getElementById('subject-info');
    const statusPill = document.getElementById('status-pill');
    const dogTagSection = document.getElementById('dog-tag');
    const profileSection = document.getElementById('profile');
    const metricsSection = document.getElementById('metrics');
    const incidentsSection = document.getElementById('incidents');

    function populateRoster() {
        characters.forEach((character, index) => {
            const li = document.createElement('li');
            li.setAttribute('data-index', index);
            li.setAttribute('role', 'option');
            li.setAttribute('aria-selected', 'false');
            li.setAttribute('tabindex', index === 0 ? '0' : '-1');
            li.innerHTML = `
                <strong>${character.name}</strong>
                <br>
                <span>${character.role}</span>
            `;
            rosterList.appendChild(li);
        });
    }

    // Keyboard Navigation
    rosterList.addEventListener('keydown', (event) => {
        const currentFocus = document.activeElement;
        if (!currentFocus || !rosterList.contains(currentFocus)) return;

        const items = Array.from(rosterList.querySelectorAll('li'));
        const index = items.indexOf(currentFocus);

        let newIndex = index;

        if (event.key === 'ArrowDown') {
            newIndex = Math.min(index + 1, items.length - 1);
            event.preventDefault();
        } else if (event.key === 'ArrowUp') {
            newIndex = Math.max(index - 1, 0);
            event.preventDefault();
        } else if (event.key === 'Enter' || event.key === ' ') {
            selectCharacter(index);
            event.preventDefault();
            return;
        } else {
            return;
        }

        if (newIndex !== index) {
            items[index].setAttribute('tabindex', '-1');
            items[newIndex].setAttribute('tabindex', '0');
            items[newIndex].focus();
        }
    });

    rosterList.addEventListener('click', (event) => {
        const target = event.target.closest('li');
        if (target) {
            const index = Number(target.getAttribute('data-index'));

            // Update tabindex focus to clicked item
            const items = rosterList.querySelectorAll('li');
            items.forEach(item => item.setAttribute('tabindex', '-1'));
            target.setAttribute('tabindex', '0');

            selectCharacter(index);
        }
    });

    function selectCharacter(index) {
        // Remove active class from all items
        const rosterItems = rosterList.querySelectorAll('li');
        rosterItems.forEach(item => {
            item.classList.remove('active');
            item.setAttribute('aria-selected', 'false');
        });

        // Add active class to the selected item
        rosterItems[index].classList.add('active');
        rosterItems[index].setAttribute('aria-selected', 'true');

        const character = characters[index];
        updateMainContent(character);
    }

    function updateMainContent(character) {
        subjectInfo.textContent = `SUBJECT: ${character.name} – ${character.role}`;
        statusPill.textContent = character.status;

        updateDogTag(character.dogTag);
        updateProfile(character.profile);
        updateMetrics(character.metrics);
        updateIncidents(character);
    }

    function updateMetrics(metrics) {
        metricsSection.innerHTML = `
            <h3>OPERATIONAL METRICS</h3>
            <div class="metric">
                <span class="metric-label">Obedience to Command</span>
                <div class="metric-bar-container">
                    <div class="metric-bar" style="width: ${metrics.obedience}%"></div>
                </div>
                <span class="metric-value">${metrics.obedience}%</span>
            </div>
            <div class="metric">
                <span class="metric-label">Survival Instinct</span>
                <div class="metric-bar-container">
                    <div class="metric-bar" style="width: ${metrics.survival}%"></div>
                </div>
                <span class="metric-value">${metrics.survival}%</span>
            </div>
            <div class="metric">
                <span class="metric-label">Faith in the System</span>
                <div class="metric-bar-container">
                    <div class="metric-bar" style="width: ${metrics.faith}%"></div>
                </div>
                <span class="metric-value">${metrics.faith}%</span>
            </div>
        `;
    }

    function updateDogTag(dogTag) {
        dogTagSection.innerHTML = `
            <h3>IDENTIFICATION (DOG TAG)</h3>
            <div class="dog-tag-front">
                <h4>FRONT</h4>
                ${dogTag.front.map(line => `<p>${line}</p>`).join('')}
            </div>
            <div class="dog-tag-back">
                <h4>BACK</h4>
                ${dogTag.back.map(line => `<p>${line}</p>`).join('')}
            </div>
        `;
    }

    function updateProfile(profile) {
        profileSection.innerHTML = `
            <h3>PSYCHOLOGICAL PROFILE</h3>
            <p><strong>Assessment:</strong> ${profile.assessment}</p>
            <p><strong>Risk:</strong> ${profile.risk}</p>
            <div class="tags">
                ${profile.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
        `;
    }

    function updateIncidents(character) {
        incidentsSection.innerHTML = `
            <h3>KEY INCIDENTS & EVIDENCE</h3>
            <h4>MISSIONS</h4>
            <div class="tags">
                ${character.missions.map(mission => `<span>${mission}</span>`).join('')}
            </div>
            <h4>INCIDENTS</h4>
            <ul>
                ${character.incidents.map(incident => `<li>${incident}</li>`).join('')}
            </ul>
            <h4>EVIDENCE LOG</h4>
            <blockquote>
                ${character.evidence.map(e => `<p>"${e.quote}"<cite> – ${e.source}</cite></p>`).join('')}
            </blockquote>
        `;
    }

    populateRoster();
});
