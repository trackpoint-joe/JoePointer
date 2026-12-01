// === SCROLL RESTORATION CONTROL ===
// Force page to always return to top on refresh/navigation
// Rationale: Portfolio sites are navigation-driven (sticky nav), not scroll-driven
// This ensures predictable UX and proper URL sharing behavior

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Reset scroll position on page load
window.addEventListener('load', () => {
    const hash = window.location.hash;

    if (hash) {
        // URL has an anchor - scroll to that section after a brief delay.
        // Use navScrollTo (not scrollIntoView) to bypass Chrome's bug where
        // scrollIntoView ignores scroll-padding-top on the html element.
        setTimeout(() => {
            const target = document.querySelector(hash);
            if (target) {
                navScrollTo(target);
            }
        }, 100);
    } else {
        // No anchor - return to top
        window.scrollTo({ top: 0, behavior: 'instant' });
    }
});

// Ensure scroll resets before page unload
window.addEventListener('beforeunload', () => {
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
});

// === END SCROLL RESTORATION CONTROL ===

// === INDUSTRY TEMPLATE & EMPLOYER ROUTING SYSTEM ===

// Employer profile database
var employerProfiles = {
    // Finance/Banking
    'finance': { industry: 'finance', company: '', welcome: '' },
    'goldman': { industry: 'finance', company: 'Goldman Sachs', welcome: '' },
    'goldman-sachs': { industry: 'finance', company: 'Goldman Sachs', welcome: '' },
    'jpmorgan': { industry: 'finance', company: 'JPMorgan Chase', welcome: '' },
    'wells-fargo': { industry: 'finance', company: 'Wells Fargo', welcome: '' },
    'boa': { industry: 'finance', company: 'Bank of America', welcome: '' },
    'citi': { industry: 'finance', company: 'Citigroup', welcome: '' },

    // Tech/Startups
    'tech': { industry: 'tech', company: '', welcome: '' },
    'google': { industry: 'tech', company: 'Google', welcome: '' },
    'amazon': { industry: 'tech', company: 'Amazon', welcome: '' },
    'microsoft': { industry: 'tech', company: 'Microsoft', welcome: '' },
    'meta': { industry: 'tech', company: 'Meta', welcome: '' },
    'apple': { industry: 'tech', company: 'Apple', welcome: '' },
    'salesforce': { industry: 'tech', company: 'Salesforce', welcome: '' },

    // Consulting
    'consulting': { industry: 'consulting', company: '', welcome: '' },
    'bcg': { industry: 'consulting', company: 'Boston Consulting Group', welcome: '' },
    'mckinsey': { industry: 'consulting', company: 'McKinsey & Company', welcome: '' },
    'bain': { industry: 'consulting', company: 'Bain & Company', welcome: '' },
    'deloitte': { industry: 'consulting', company: 'Deloitte', welcome: '' },
    'accenture': { industry: 'consulting', company: 'Accenture', welcome: '' },

    // Healthcare/Pharma
    'healthcare': { industry: 'healthcare', company: '', welcome: '' },
    'uhg': { industry: 'healthcare', company: 'UnitedHealth Group', welcome: '' },
    'cvs': { industry: 'healthcare', company: 'CVS Health', welcome: '' },
    'pfizer': { industry: 'healthcare', company: 'Pfizer', welcome: '' },
    'johnson-johnson': { industry: 'healthcare', company: 'Johnson & Johnson', welcome: '' },
    'kaiser': { industry: 'healthcare', company: 'Kaiser Permanente', welcome: '' },
    'labcorp': { industry: 'healthcare', company: 'LabCorp',
        welcome: {
            role: 'Principal AI Enablement Engineer',
            body: 'I build what I enable. I direct multi-agent systems every day and decide what each agent is allowed to do, which is why I can tell a good technical answer from a bad one.',
            links: [['Try My AI Delivery Readiness Review', '/ai-review/?company=labcorp'], ["How I'd Run Your First 90 Days", '#day-90-plan']]
        },
        resume: 'resources/Joe_Pointer_Resume_Labcorp.pdf' },
    // Band blanked 2026-10-16: GuideWell cancelled the Principal AI Enablement position. Profile and resume stay so the link still works.
    'florida-blue': { industry: 'healthcare', company: 'Florida Blue', welcome: '', resume: 'resources/Joe_Pointer_Resume_Florida_Blue.pdf' },
    'bpx': { industry: 'energy', company: 'BPX Energy',
        welcome: {
            role: 'Principal AI Delivery & Quality Lead',
            body: 'The AI I was using on Future Me, Answered invented two testimonials, and they sat live for three months before a review agent I built caught them. I moved my rule against made-up quotes into the instruction file every AI session loads, my co-founder and I put review agents on every pull request, and the same defect three weeks later was caught on the first commit.',
            links: [['Try My AI Delivery Readiness Review', '/ai-review/?company=bpx'], ["How I'd Run Your First 90 Days", '#day-90-plan']]
        },
        resume: 'resources/Joe_Pointer_Resume_BPX.pdf' },

    // Active Applications
    // NOTE: Per-company chatContext (Joe's private positioning strategy) has been
    // moved SERVER-SIDE into the Cloudflare Worker so it is no longer readable in
    // this public file. These entries keep only the non-sensitive fields the page
    // needs client-side (industry, company, welcome, resume). The Worker re-derives
    // the same slug from ?company= and appends the matching chatContext itself.
    'deltek': { industry: 'tech', company: 'Deltek', welcome: '', resume: 'resources/Joe_Pointer_Resume_Deltek.pdf' },
    'tri-state': { industry: 'tech', company: 'Tri-State', welcome: '', resume: 'resources/Joe_Pointer_Resume_Tri_State.pdf' },
    'cherry-bekaert': { industry: 'consulting', company: 'Cherry Bekaert', welcome: '' },
    'schwab': { industry: 'finance', company: 'Charles Schwab', welcome: '',
        resume: 'resources/Joe_Pointer_Resume_Schwab_AI_Acceleration.pdf' },
    'charles-schwab': { industry: 'finance', company: 'Charles Schwab', welcome: '',
        resume: 'resources/Joe_Pointer_Resume_Schwab_AI_Acceleration.pdf' },
    'human-agency': { industry: 'tech', company: 'Human Agency', welcome: '', resume: 'resources/Joe_Pointer_Resume_Human_Agency.pdf' },
    'ai-vp-insurance': { industry: 'finance', company: 'VP AI Strategy', welcome: '' },
    'github': { industry: 'tech', company: 'GitHub', welcome: '', resume: 'resources/Joe_Pointer_Resume_GitHub.pdf' },
    'davita': { industry: 'healthcare', company: 'DaVita', welcome: '', resume: 'resources/Joe_Pointer_Resume_DaVita.pdf' },
    'ge-aerospace': { industry: 'tech', company: 'GE Aerospace', welcome: '', resume: 'resources/Joe_Pointer_Resume_GE_Aerospace.pdf' },
    'amplify': { industry: 'tech', company: 'Amplify', welcome: '', resume: 'resources/Joe_Pointer_Resume_Amplify.pdf' },
    'spring-health': { industry: 'healthcare', company: 'Spring Health', welcome: '', resume: 'resources/Joe_Pointer_Resume_Spring_Health.pdf' },
    'fxi': { industry: 'tech', company: 'FXI', welcome: '', resume: 'resources/Joe_Pointer_Resume_FXI.pdf' },
    'novartis': { industry: 'healthcare', company: 'Novartis', welcome: '', resume: 'resources/Joe_Pointer_Resume_Novartis.pdf' },
    'ahead': { industry: 'tech', company: 'AHEAD', welcome: '', resume: 'resources/Joe_Pointer_Resume_AHEAD.pdf' },
    'lifestance': { industry: 'healthcare', company: 'LifeStance Health', welcome: '', resume: 'resources/Joe_Pointer_Resume_LifeStance.pdf' },
    'instructure': { industry: 'tech', company: 'Instructure', welcome: '', resume: 'resources/Joe_Pointer_Resume_Instructure.pdf' },
    'intradiem': { industry: 'tech', company: 'Intradiem', welcome: '', resume: 'resources/Joe_Pointer_Resume_Intradiem.pdf' },
    'autodesk': { industry: 'tech', company: 'Autodesk', welcome: '', resume: 'resources/Joe_Pointer_Resume_Autodesk.pdf' },
    'patriot-growth': { industry: 'tech', company: 'Patriot Growth', welcome: '', resume: 'resources/Joe_Pointer_Resume_Patriot.pdf' },
    'nimble-gravity': { industry: 'tech', company: 'Nimble Gravity', welcome: '', resume: 'resources/Joe_Pointer_Resume_Nimble_Gravity.pdf' },
    'apptegy': { industry: 'tech', company: 'Apptegy', welcome: '', resume: 'resources/Joe_Pointer_Resume_Apptegy.pdf' },
    'bdo': { industry: 'finance', company: 'BDO', welcome: '', resume: 'resources/Joe_Pointer_Resume_BDO.pdf' },
    'digital-realty': { industry: 'tech', company: 'Digital Realty', welcome: '', resume: 'resources/Joe_Pointer_Resume_Digital_Realty.pdf' },
    'one-call': { industry: 'healthcare', company: 'One Call', welcome: '', resume: 'resources/Joe_Pointer_Resume_One_Call.pdf' },
    'vail-resorts': { industry: 'operations', company: 'Vail Resorts',
        welcome: {
            role: 'Sr. Director, Enterprise Technology and AI Transformation',
            body: 'Three of my fifteen years at TIAA were as an internal Lean consultant, and I still start with the process before the tool.',
            links: [["How I'd Run Your First 90 Days", '#day-90-plan'], ['The CareerSpark Case Study', '#project-careerspark']]
        },
        resume: 'resources/Joe_Pointer_Resume_Vail_Resorts.pdf' },
    'janus-henderson': { industry: 'finance', company: 'Janus Henderson',
        welcome: {
            role: 'Head of AI Academy',
            body: 'I led a team of seven that designed five self-paced curriculum tracks at TIAA, and I report access and adoption as different numbers.',
            links: [['The CareerSpark Case Study', '#project-careerspark'], ["How I'd Run Your First 90 Days", '#day-90-plan']]
        },
        resume: 'resources/Joe_Pointer_Resume_Janus_Henderson.pdf' },
    // Band blanked 2026-09-19: TIFIN closed the requisition. A band naming a role that no
    // longer exists is worse than no band. Profile and resume stay so the link still works.
    'tifin': { industry: 'finance', company: 'TIFIN', welcome: '',
        resume: 'resources/Joe_Pointer_Resume_TIFIN.pdf' },
    // Band blanked 2026-10-12: Express Flooring rejected the application. Profile and resume stay so the link still works.
    'express-flooring': { industry: 'operations', company: 'Express Flooring', welcome: '', resume: 'resources/Joe_Pointer_Resume_Express_Flooring.pdf' },
    'baker-tilly': { industry: 'consulting', company: 'Baker Tilly',
        welcome: {
            role: 'AI Program Enablement Senior Manager',
            body: 'I do not write code. I design agent systems, decide what each one is allowed to do, and direct the build, and at TIAA I ran one adoption operating model across seven Client Services business areas whose leaders did not report to me.',
            links: [['The Agent System I Built', '#project-careerpointers'], ['The CareerSpark Case Study', '#project-careerspark']]
        },
        resume: 'resources/Joe_Pointer_Resume_Baker_Tilly.pdf' },
    'avalara': { industry: 'tech', company: 'Avalara', welcome: '',
        resume: 'resources/Joe_Pointer_Resume_Avalara.pdf' },
    // Band blanked 2026-10-16: Sun Chemical rejected the application. Profile and resume stay so the link still works.
    'sun-chemical': { industry: 'operations', company: 'Sun Chemical', welcome: '', resume: 'resources/Joe_Pointer_Resume_Sun_Chemical.pdf' }
};

// Apply industry template based on URL path or query parameter
function applyIndustryTemplate() {
    // Check URL path
    const path = window.location.pathname.replace(/^\/|\/$/g, '').toLowerCase();

    // Check query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const industryParam = urlParams.get('industry');
    const companyParam = urlParams.get('company');
    // ?welcome= was removed 2026-09-06. Welcome copy lives in the employer profile below,
    // which keeps the magic link short and means only Joe can author what the page says.

    let profile = null;

    // Try to match URL path to employer profile
    if (path && employerProfiles[path]) {
        profile = employerProfiles[path];
    }
    // Fall back to query parameters
    else if (industryParam || companyParam) {
        let derivedIndustry = industryParam || '';

        // Employer profile industry always wins over URL parameter
        let derivedCompany = companyParam || '';
        let derivedResume = '';
        // Carried from the matched profile, never from the URL. This is the field the
        // welcome band renders, so forgetting to copy it here silently disables the
        // whole feature on every query-string link, which is every link Joe sends.
        let derivedWelcome = '';
        if (companyParam) {
            const slug = companyParam.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/g, '');
            const bySlug = employerProfiles[slug];
            const byName = !bySlug && Object.values(employerProfiles).find(
                ep => ep.company && ep.company.toLowerCase() === companyParam.toLowerCase()
            );
            const matched = bySlug || byName;
            if (matched) {
                derivedIndustry = matched.industry;
                derivedCompany = matched.company || derivedCompany;
                derivedResume = matched.resume || '';
                derivedWelcome = matched.welcome || '';
            } else {
                // NO PROFILE MATCH: write nothing. This used to prettify the raw URL
                // value, so ?company=fdujbc greeted a visitor with "Prepared for Fdujbc"
                // in the hero and the sticky banner. Analytics showed real traffic hitting
                // it (found 2026-09-15). Anyone could put any string in front of Joe's
                // name. Leaving this empty lets the `if (profile.company)` guard below
                // suppress the write.
                derivedCompany = '';
            }
        }

        profile = {
            industry: derivedIndustry,
            company: derivedCompany,
            welcome: derivedWelcome,
            resume: derivedResume
        };
    }

    // Industries with no palette of their own that borrow another's.
    // Added 2026-09-03: 'energy' had an alias in index.html that never reached
    // this code path, so ?industry=energy rendered with no template at all.
    const VISUAL_TEMPLATE = { energy: 'operations' };

    if (profile) {
        // Apply industry template
        if (profile.industry) {
            const visual = VISUAL_TEMPLATE[profile.industry] || profile.industry;
            document.body.setAttribute('data-industry', visual);
        }

        // Serve company-specific resume when available, else industry default
        applyResumeVersion(profile.industry, profile.resume);

        // Update company name if provided
        if (profile.company) {
            updateCompanyName(profile.company);
        }

        // Display welcome message if provided
        if (profile.welcome) {
            renderWelcomeBand(profile.welcome, profile.company);
        }

        // Store in localStorage for admin panel
        localStorage.setItem('currentProfile', JSON.stringify(profile));
    }
}

// Swap resume download links. A company-specific resume (explicitResume) wins;
// otherwise fall back to the industry template, then the default.
// The `download` attribute is always set to "Joe_Pointer_Resume.pdf" so the
// file saves with a clean name regardless of the internal filename served.
function applyResumeVersion(industry, explicitResume) {
    const resumeMap = {
        tech:        'resources/Joe_Pointer_Resume_Tech.pdf',
        healthcare:  'resources/Joe_Pointer_Resume_Healthcare.pdf',
        consulting:  'resources/Joe_Pointer_Resume_Consulting.pdf',
        finance:     'resources/Joe_Pointer_Resume.pdf',
    };
    const file = explicitResume || resumeMap[industry] || 'resources/Joe_Pointer_Resume.pdf';
    document.querySelectorAll('a[href*="Joe_Pointer_Resume"]').forEach(link => {
        // Only swap the 1-page resume button, not the Executive Brief
        if (link.href.includes('Resume_Full')) return;
        link.setAttribute('href', file);
        link.setAttribute('download', 'Joe_Pointer_Resume.pdf');
    });
}

// Update company name throughout the site (sticky banner + hero + target role)
function updateCompanyName(companyName) {
    if (!companyName) return;

    // Update sticky banner
    const stickyCompanyName = document.getElementById('stickyCompanyName');
    if (stickyCompanyName) {
        stickyCompanyName.textContent = companyName;
    }

    // Update hero personalization
    const heroCompanyName = document.getElementById('heroCompanyName');
    if (heroCompanyName) {
        heroCompanyName.textContent = `Prepared for ${companyName}`;
    }

    // Update target role section (legacy location). Built from DOM nodes rather than an
    // innerHTML template: an unmatched ?company= value is prettified and reaches this line
    // as-is, so a template literal here renders whatever markup the URL carried.
    const targetElement = document.querySelector('.target-role h2');
    if (targetElement) {
        targetElement.textContent = 'Director/VP Opportunities';
        targetElement.appendChild(document.createElement('br'));
        const preparedFor = document.createElement('span');
        preparedFor.style.cssText = 'font-size: 0.8em; color: var(--accent, var(--gold)); font-weight: 600;';
        preparedFor.textContent = `Prepared for ${companyName}`;
        targetElement.appendChild(preparedFor);
    }
}

// Display welcome message in hero personalization (above the fold)
// Render the welcome band for a magic-link visitor. `welcome` is an object on the
// employer profile: { role, body, links: [[label, href], [label, href]] }.
//
// textContent throughout, never innerHTML. The copy is authored by Joe in this file
// rather than passed through the URL, but the rule stands anyway: nothing that reaches
// the page from a variable gets parsed as markup.
//
// The band's links are already in the HTML so app.js's smooth-scroll handler has bound
// them at parse time. Only their text and href change here; the handler reads href at
// click time, so a swapped href still scrolls and still triggers the section reveal.
function renderWelcomeBand(welcome, companyName) {
    if (!welcome || !welcome.body) return;

    const band = document.getElementById('welcomeBand');
    const eyebrow = document.getElementById('welcomeEyebrow');
    const body = document.getElementById('welcomeBody');
    if (!band || !eyebrow || !body) return;

    // welcome.eyebrow overrides the template when a posted title does not fit it.
    // TIFIN's is "Chief of Staff to the Founder and Executive Chairman", which reads as a
    // stutter inside "For the X role at Y". The title itself must stay verbatim either
    // way: it is what the cover letter RE: line says, and per-company context repeats the
    // submitted materials' wording.
    eyebrow.textContent = welcome.eyebrow
        ? welcome.eyebrow
        : (welcome.role ? `For the ${welcome.role} role at ${companyName}` : `Prepared for ${companyName}`);
    body.textContent = welcome.body;

    const anchors = [
        document.getElementById('welcomeLinkOne'),
        document.getElementById('welcomeLinkTwo')
    ];
    anchors.forEach((a, i) => {
        const pair = (welcome.links || [])[i];
        if (!a) return;
        if (!pair) { a.hidden = true; return; }
        a.textContent = pair[0];
        a.setAttribute('href', pair[1]);
        a.hidden = false;
    });

    band.hidden = false;

    // The hero label is separate from the band on purpose. The band sits roughly three
    // screens down on a phone; this is the only personalization a phone reader sees
    // before scrolling, because the sticky company banner is off-screen until 100px.
    const heroPrepared = document.getElementById('heroPrepared');
    if (heroPrepared && companyName) {
        heroPrepared.textContent = `Prepared for ${companyName}`;
        heroPrepared.hidden = false;
    }
}

// Sticky company banner scroll detection
window.addEventListener('scroll', () => {
    const companyBanner = document.getElementById('companyBanner');
    const stickyCompanyName = document.getElementById('stickyCompanyName');

    // Only show banner if company name is set and user has scrolled
    if (companyBanner && stickyCompanyName && stickyCompanyName.textContent.trim() !== '') {
        if (window.scrollY > 100) {
            companyBanner.classList.add('visible');
        } else {
            companyBanner.classList.remove('visible');
        }
    }
});

// Initialize on page load
applyIndustryTemplate();

// === END INDUSTRY TEMPLATE & EMPLOYER ROUTING ===

// navScrollTo: scroll a target element into view, clearing the live nav bottom.
// Uses window.scrollTo instead of scrollIntoView to bypass Chrome's known bug
// where scrollIntoView ignores scroll-padding-top on the html element.
// Measures nav.getBoundingClientRect().bottom at call time so it works correctly
// regardless of nav height, scroll state (compact vs full), or breakpoint.
const TITLE_GAP = 8;
// Visitors who ask their device for less motion get instant jumps, not long smooth scrolls
// (motion review, 2026-11-30).
function scrollMode() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
function navScrollTo(target, delay) {
    function doScroll() {
        const nav = document.getElementById('mainNav');
        const subnav = document.getElementById('projectSubnav');
        const navBottom = nav ? nav.getBoundingClientRect().bottom : 0;

        // Project cards sit below the sticky subnav — include subnav in the offset.
        // Use the subnav's CSS sticky-top + rendered height rather than
        // getBoundingClientRect().bottom: the latter is inaccurate mid-animation
        // (the subnav may still be scrolling into position, giving a value like
        // 900+px which inflates the offset and leaves the card too low in the
        // viewport on the first click after navigating to the projects section).
        let offset = navBottom;
        // Anything inside a case study (the card, or a section collapsing within it)
        // also clears the sticky case-study tabs (Joe, 2026-11-30).
        const inCard = !!target.closest('.project-card');
        if (subnav && inCard) {
            const subnavStickyTop    = parseFloat(getComputedStyle(subnav).top) || 0;
            const subnavHeight       = subnav.getBoundingClientRect().height;
            const subnavStickyBottom = subnavStickyTop + subnavHeight;
            if (subnavStickyBottom > navBottom) offset = subnavStickyBottom;
        }

        // A main-menu section lands with its TITLE at the same spot under the menu bar,
        // whatever the section's own top padding (Joe, 2026-11-20). Other targets keep
        // the old 8px clearance from their top edge. The ladder scene (#climb) is a
        // centered full-screen scene: it lands with its dark background flush under the
        // menu bar instead (Joe, 2026-11-19).
        const isCard = inCard;
        const isScene = target.id === 'climb';
        const title = (isCard || isScene) ? null : target.querySelector(':scope .section-header h2');
        const anchor = title || target;
        const gap = title ? TITLE_GAP : (isScene ? 0 : 8);
        const want = (off) => Math.max(0, anchor.getBoundingClientRect().top + window.pageYOffset - off - gap);
        window.scrollTo({ top: want(offset), behavior: scrollMode() });

        // The menu bar shrinks once the page scrolls, and images can move the page
        // mid-scroll. Once it settles, re-measure the bar and nudge the title onto the line.
        if (isCard) return;
        let done = false;
        const settle = () => {
            if (done) return; done = true;
            setTimeout(() => {
                const live = nav ? nav.getBoundingClientRect().bottom : 0;
                const off = anchor.getBoundingClientRect().top - (live + gap);
                // A small correction is made instantly: a second animated scroll after the
                // first has stopped reads as a glitch (motion review, 2026-11-30).
                if (Math.abs(off) > 2) window.scrollTo({ top: want(live), behavior: Math.abs(off) > 120 ? scrollMode() : 'instant' });
            }, 350);
        };
        window.addEventListener('scrollend', settle, { once: true });
        setTimeout(settle, 1500);
    }
    delay ? setTimeout(doScroll, delay) : doScroll();
}

// Smooth scrolling for anchor links
// On mobile the menu sets body.overflow:hidden while open.
// We detect whether the mobile menu is open and, if so, wait one frame after
// it closes before scrolling so the overflow lock has been released.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        const quickLinks = document.getElementById('quickLinks');
        const menuIsOpen = quickLinks && quickLinks.classList.contains('mobile-menu-open');

        // After smooth scroll settles, force-reveal any project-card that the
        // IntersectionObserver missed during programmatic scrolling.
        //
        // Why polling instead of scrollend or a fixed timeout:
        // • scrollend (Chrome 114+/Firefox 109+/Safari 17+) fires mid-animation
        //   in practice, so the card isn't in the viewport when the check runs.
        //   Setting a "done" flag at that point permanently blocks the fallback.
        // • A fixed timeout (e.g. 750ms) runs while the scroll may still be
        //   animating — the card hasn't landed yet.
        //
        // Polling every 100ms (up to 2 s) continues until at least one card
        // becomes visible, so it naturally catches the card the moment the
        // scroll animation delivers it into the viewport.
        function revealAfterScroll(delay) {
            // Reveal the target section itself immediately after a short grace period
            // (the section starts at opacity:0 and needs the IO or this nudge).
            setTimeout(() => {
                if (target.style.opacity !== '1') {
                    target.style.opacity = '1';
                    target.style.transform = 'translateY(0)';
                }
            }, delay + 350);

            // Poll every 100ms to reveal project cards that enter the viewport
            // at opacity:0. Stops after the first successful reveal or 2 seconds.
            setTimeout(() => {
                let ticks = 0;
                const poll = setInterval(() => {
                    ticks++;
                    let revealed = false;
                    document.querySelectorAll('.project-card').forEach(card => {
                        if (card.style.opacity === '1') { revealed = true; return; }
                        const r = card.getBoundingClientRect();
                        if (r.top < window.innerHeight && r.bottom > 0) {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                            revealed = true;
                        }
                    });
                    if (revealed || ticks >= 20) clearInterval(poll);
                }, 100);
            }, delay);
        }

        if (menuIsOpen) {
            // Delay scroll until after closeMobileMenu restores body overflow
            navScrollTo(target, 50);
            revealAfterScroll(50);
        } else {
            navScrollTo(target);
            revealAfterScroll(0);
        }
    });
});

// Scroll progress indicator removed in the restraint pass. The element is
// gone from index.html; guard stays so older cached pages don't throw.
window.addEventListener('scroll', () => {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = (window.scrollY / windowHeight) * 100 + '%';
});

// Nav scroll effect
let lastScroll = 0;
const nav = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Card fade-ins removed in the bold rebuild (2026-11-19): the team named staggered
// fade-ins as the AI-made tell. Cards are visible on load.

// ========================================
// MOBILE MENU FUNCTIONALITY
// ========================================

// Create mobile menu overlay
const mobileOverlay = document.createElement('div');
mobileOverlay.className = 'mobile-menu-overlay';
document.body.appendChild(mobileOverlay);

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const quickLinks = document.getElementById('quickLinks');
const mobileMenuLinks = quickLinks.querySelectorAll('a');

// Toggle mobile menu
function toggleMobileMenu() {
    const isOpen = quickLinks.classList.contains('mobile-menu-open');

    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

// Open mobile menu
function openMobileMenu() {
    quickLinks.classList.add('mobile-menu-open');
    mobileMenuToggle.classList.add('active');
    mobileOverlay.classList.add('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open'); // hides floating buttons under the drawer
    document.body.style.overflow = 'hidden'; // Prevent scrolling

    // Update active nav link when menu opens to ensure correct highlighting
    updateActiveNavLink();
}

// Close mobile menu
function closeMobileMenu() {
    quickLinks.classList.remove('mobile-menu-open');
    mobileMenuToggle.classList.remove('active');
    mobileOverlay.classList.remove('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = ''; // Restore scrolling
}

// Event listeners
mobileMenuToggle?.addEventListener('click', toggleMobileMenu);

// Close menu when clicking overlay
mobileOverlay.addEventListener('click', closeMobileMenu);

// Close menu when clicking a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

// Close menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && quickLinks.classList.contains('mobile-menu-open')) {
        closeMobileMenu();
    }
});

// ========================================
// GOOGLE ANALYTICS EVENT TRACKING
// ========================================

// Track PDF Downloads
document.querySelectorAll('a[href*=".pdf"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const fileName = this.getAttribute('href').split('/').pop();
        if (typeof gtag !== 'undefined') {
            gtag('event', 'file_download', {
                'event_category': 'Downloads',
                'event_label': fileName,
                'file_name': fileName,
                'file_extension': 'pdf'
            });
        }
    });
});

// Track Email Link Clicks
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const email = this.getAttribute('href').replace('mailto:', '').split('?')[0];
        if (typeof gtag !== 'undefined') {
            gtag('event', 'email_click', {
                'event_category': 'Contact',
                'event_label': 'Email Click',
                'contact_method': 'email'
            });
        }
    });
});

// Track LinkedIn Profile Clicks
document.querySelectorAll('a[href*="linkedin.com"]').forEach(link => {
    link.addEventListener('click', function(e) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'social_click', {
                'event_category': 'Social Media',
                'event_label': 'LinkedIn Profile',
                'platform': 'linkedin'
            });
        }
    });
});

// Track Scroll Depth
let scrollDepthTracked = {
    '25': false,
    '50': false,
    '75': false,
    '90': false
};

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolledPercent = Math.round((window.scrollY / windowHeight) * 100);

    Object.keys(scrollDepthTracked).forEach(depth => {
        if (scrolledPercent >= parseInt(depth) && !scrollDepthTracked[depth]) {
            scrollDepthTracked[depth] = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    'event_category': 'Engagement',
                    'event_label': `${depth}% Scrolled`,
                    'value': parseInt(depth)
                });
            }
        }
    });
});

// Track CTA Button Clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const buttonText = this.textContent.trim();
        const buttonHref = this.getAttribute('href');

        // Only track if not a download link (already tracked above) or anchor link
        // (null guard: a .btn without href, e.g. a <button>, must not throw)
        if (buttonHref && !buttonHref.includes('.pdf') && !buttonHref.startsWith('#')) {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'cta_click', {
                    'event_category': 'CTA',
                    'event_label': buttonText,
                    'button_location': this.closest('section')?.className || 'unknown'
                });
            }
        }
    });
});

// ========================================
// SCROLL SPY: ACTIVE NAVIGATION INDICATOR
// ========================================

// Get all navigation links and sections
const navLinks = document.querySelectorAll('.quick-links a[href^="#"]');
const sections = Array.from(navLinks).map(link => {
    const href = link.getAttribute('href');
    return document.querySelector(href);
}).filter(section => section !== null);

// Function to update active nav link based on scroll position
function updateActiveNavLink() {
    // Fixed header heights
    // Mobile (≤768px): Banner ~64px + Nav 73px = ~139px total
    // iPad (769-1024px): Banner 95px + Nav 83px = 178px total
    // Desktop (>1024px): Banner 68px + Nav 72px = 140px total
    const width = window.innerWidth;
    const headerHeight = width <= 768 ? 139 : (width <= 1024 ? 178 : 140);

    // Increase the offset for scroll spy detection so sections become active sooner
    // We want "How I Think" to be highlighted when the user is viewing it,
    // not when they've scrolled far past it
    // Using header height + 50% makes sections active when content is clearly visible
    const detectionOffset = Math.floor(headerHeight * 1.5);
    const triggerPoint = window.scrollY + detectionOffset;

    // Find which section is currently in view
    // We iterate in reverse to find the last section whose top has passed the trigger point
    let currentSection = null;

    for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionTop = section.offsetTop;

        // A section is active when its top is at or above the trigger point
        // The larger offset means sections become active earlier as you scroll down
        if (sectionTop <= triggerPoint) {
            currentSection = section;
            break;
        }
    }

    // Update active class on nav links
    navLinks.forEach(link => {
        link.classList.remove('active');

        if (currentSection) {
            const href = link.getAttribute('href');
            if (href === `#${currentSection.id}`) {
                link.classList.add('active');
            }
        }
    });
}

// Update on scroll with debouncing for performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveNavLink();
    });
});

// Update on page load
window.addEventListener('load', updateActiveNavLink);

// Update when hash changes (direct navigation)
window.addEventListener('hashchange', () => {
    setTimeout(updateActiveNavLink, 100);
});

// Update on window resize (viewport change, device rotation)
let resizeTimeout;
window.addEventListener('resize', () => {
    if (resizeTimeout) {
        clearTimeout(resizeTimeout);
    }
    resizeTimeout = setTimeout(updateActiveNavLink, 100);
});

// ============================================
// DYNAMIC SCROLL-MARGIN CALCULATOR FOR PROJECT CARDS
// scroll-padding-top (on html) and scroll-margin-top (on card) STACK.
// This measures the real subnav height and sets the exact additional
// offset needed so cards land just below the sticky subnav.
// ============================================
(function() {
    function updateProjectScrollMargins() {
        const subnav = document.getElementById('projectSubnav');
        const projectCards = document.querySelectorAll('.project-card');
        if (!subnav || !projectCards.length) return;

        // On mobile the sub-nav is position:static (not sticky).
        // In that case no extra scroll margin is needed — scroll-padding-top
        // on the html element already handles the fixed nav clearance.
        const subnavPosition = getComputedStyle(subnav).position;
        if (subnavPosition !== 'sticky') {
            projectCards.forEach(card => { card.style.scrollMarginTop = '0px'; });
            return;
        }

        // Actual scroll-padding-top already applied to the html element
        const scrollPaddingTop = parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop
        ) || 0;

        // The subnav's CSS sticky-top value (varies by breakpoint)
        const subnavStickyTop = parseFloat(getComputedStyle(subnav).top) || 0;

        // The subnav's actual rendered height (changes on resize/wrap)
        const subnavHeight = subnav.getBoundingClientRect().height;

        // Where the subnav bottom sits in the viewport when sticky
        const subnavBottom = subnavStickyTop + subnavHeight;

        // Desired card top = subnav bottom + 20px breathing room
        // Subtract scroll-padding-top to avoid double-stacking
        const scrollMargin = Math.max(0, Math.round(subnavBottom + 20 - scrollPaddingTop));

        projectCards.forEach(card => {
            card.style.scrollMarginTop = scrollMargin + 'px';
        });
    }

    window.addEventListener('load', updateProjectScrollMargins);
    window.addEventListener('resize', () => {
        clearTimeout(window._sMarginTimeout);
        window._sMarginTimeout = setTimeout(updateProjectScrollMargins, 120);
    });
})();

// ============================================
// NAV GEOMETRY TRACKER
// Sets two CSS custom properties on <html>:
//   --banner-height : actual rendered banner height (Math.ceil)
//   --nav-bottom    : banner-height + scrolled nav height
//
// --banner-height drives .nav { top: var(--banner-height) } so the nav
// always sticks right below the banner instead of inside it.
//
// --nav-bottom drives .project-subnav { top: var(--nav-bottom) } so the
// subnav always sticks right below the nav.
//
// Both compact-block overrides (769-1219px) hardcode top values and cascade
// over these vars, so this only matters at desktop (1220px+).
// ============================================
(function () {
    function updateNavGeometry() {
        const banner = document.querySelector('.availability-banner');
        const nav    = document.getElementById('mainNav');
        const subnav = document.getElementById('projectSubnav');
        if (!banner || !nav) return;

        // --banner-height: drives .nav { top: var(--banner-height) } at desktop.
        const bannerH = Math.ceil(banner.getBoundingClientRect().height);
        document.documentElement.style.setProperty('--banner-height', bannerH + 'px');

        // Measure the nav's bottom edge to position the subnav flush below it.
        //
        // At compact widths (769-1219px) the nav is position:fixed and its
        // height is identical in both scrolled and non-scrolled states (the
        // compact CSS block sets the same padding for both). Measure as-is.
        //
        // At desktop (1220px+) the nav is position:sticky and is taller when
        // NOT scrolled (larger padding). The subnav is only visible when the
        // user is scrolled past 100px (nav has .scrolled = compact height).
        // Temporarily apply .scrolled with transitions disabled to measure the
        // compact height accurately.
        let navBCRBottom;
        const navIsFixed = getComputedStyle(nav).position === 'fixed';
        if (navIsFixed) {
            // Fixed nav: height is scroll-state-independent; measure directly.
            navBCRBottom = nav.getBoundingClientRect().bottom;
        } else {
            // Sticky nav: measure in compact (.scrolled) state.
            const wasScrolled = nav.classList.contains('scrolled');
            nav.style.transition = 'none';
            if (!wasScrolled) nav.classList.add('scrolled');
            void nav.offsetHeight;
            navBCRBottom = nav.getBoundingClientRect().bottom;
            if (!wasScrolled) nav.classList.remove('scrolled');
            void nav.offsetHeight;
            nav.style.transition = '';
        }

        // Math.round: closest integer to the real nav bottom.
        // Sub-pixel gaps between banner/nav/subnav are closed by a
        // -1px margin-top on the subnav (CSS), not by rounding up
        // which shifts everything down and creates gaps higher up.
        const navBottomPx = Math.round(navBCRBottom) + 'px';
        document.documentElement.style.setProperty('--nav-bottom', navBottomPx);

        // Set subnav inline top directly. Inline style wins over every CSS
        // rule — this eliminates the gap caused by hardcoded top values in
        // the compact CSS blocks overriding var(--nav-bottom).
        if (subnav) subnav.style.top = navBottomPx;
    }
    window.addEventListener('load', updateNavGeometry);
    // Web fonts can land after `load` and change the banner's height by a few
    // pixels — re-measure once they are ready so the nav sits flush below it.
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateNavGeometry);
    }
    window.addEventListener('resize', function () {
        clearTimeout(window._navGeoTimeout);
        window._navGeoTimeout = setTimeout(updateNavGeometry, 80);
    });
})();

// ============================================
// PRIORITY 1: BACK TO TOP BUTTON
// ============================================
(function() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: scrollMode() });
    });
})();

// ============================================
// PRIORITY 2: COLLAPSE LINK AT BOTTOM OF EACH EXPANDED SECTION
// ============================================
(function() {
    // Inject a "Collapse" button at the bottom of every .principle-content
    // and .principle-expanded element (both expand container types used on page)
    const expandContainers = document.querySelectorAll('.principle-content, .principle-expanded');

    expandContainers.forEach(container => {
        // Only inject into containers that are inside a <details> element.
        // .principle-content on "How I Think" cards is the outer wrapper (not inside
        // details), so it would produce a second, non-functional collapse button.
        if (!container.closest('details')) return;

        const collapseBtn = document.createElement('button');
        collapseBtn.className = 'details-collapse-link';
        collapseBtn.textContent = 'Collapse \u25B2';
        collapseBtn.setAttribute('aria-label', 'Collapse this section');

        collapseBtn.addEventListener('click', () => {
            const parentDetails = container.closest('details');
            if (parentDetails) {
                // The toggle handler below scrolls the closed section back under the menu bar.
                parentDetails.removeAttribute('open');
            }
        });

        container.appendChild(collapseBtn);
    });
})();

// When any expandable section closes, scroll back into view
document.querySelectorAll('details.principle-details').forEach(details => {
    details.addEventListener('toggle', () => {
        if (!details.open) {
            // Short cards (principles): scroll to the card
            // Long cards (projects): scroll to the details element itself so user keeps their place
            const principleCard = details.closest('.principle-card');
            const target = principleCard || details;
            // scrollIntoView ignored the menu bar and left the section hidden under it
            // (Joe, 2026-11-30). Only scroll back if the section's top has gone above the bars.
            const nav = document.getElementById('mainNav');
            if (target.getBoundingClientRect().top < (nav ? nav.getBoundingClientRect().bottom : 0) + 60) navScrollTo(target);
        }
    });
});

// ============================================
// PRIORITY 3: PROJECT SUB-NAVIGATION ACTIVE STATE
// ============================================
(function() {
    const pills = document.querySelectorAll('.project-subnav-pill');
    if (!pills.length) return;

    // Built in DOCUMENT order, not hardcoded. updateActivePill() below picks the
    // LAST card whose top has crossed the threshold, which only identifies the
    // current card if this list matches the order the cards appear in the page.
    // A hardcoded array silently desyncs the moment a card is added or moved:
    // any card listed too early gets overwritten by one listed after it that
    // scrolled past long ago. querySelectorAll always returns document order, so
    // deriving the list here means reordering the HTML can never break it again.
    const pillTargets = new Set(Array.from(pills).map(p => p.getAttribute('href')));
    const projectCards = Array.from(document.querySelectorAll('.project-card'))
        .filter(card => card.id && pillTargets.has('#' + card.id));

    // The strip is re-centred only when the active case study changes, so a visitor can
    // swipe the tabs by hand while the page scrolls (motion review, 2026-11-30).
    let lastPillId = null, pillFrame = 0;
    function updateActivePill() {
        // Use getBoundingClientRect() for viewport-relative coords.
        // card.offsetTop is relative to the offset parent (the section),
        // not the document — comparing it to window.scrollY gives wrong results.
        const threshold = window.innerHeight * 0.4;
        let activeCard = null;

        projectCards.forEach(card => {
            if (card.getBoundingClientRect().top <= threshold) {
                activeCard = card;
            }
        });

        // No active pill when the user is above the projects section entirely
        // (first card hasn't scrolled into the top 40% of the viewport yet)
        // or below it (last card's bottom has left the viewport above).
        const lastCard = projectCards[projectCards.length - 1];
        if (lastCard && lastCard.getBoundingClientRect().bottom < 0) {
            activeCard = null;
        }

        pills.forEach(pill => {
            pill.classList.remove('active');
        });

        if (activeCard) {
            const activePill = Array.from(pills).find(p => p.getAttribute('href') === '#' + activeCard.id);
            if (activePill) {
                activePill.classList.add('active');
                // Auto-scroll the subnav container so the active pill is visible
                const scrollContainer = activePill.closest('.project-subnav');
                if (activeCard.id !== lastPillId && scrollContainer && scrollContainer.scrollWidth > scrollContainer.clientWidth) {
                    const pillLeft = activePill.offsetLeft;
                    const pillWidth = activePill.offsetWidth;
                    const containerWidth = scrollContainer.clientWidth;
                    const targetScroll = pillLeft - (containerWidth / 2) + (pillWidth / 2);
                    scrollContainer.scrollTo({ left: targetScroll, behavior: scrollMode() });
                }
            }
        }
        lastPillId = activeCard ? activeCard.id : null;
    }

    window.addEventListener('scroll', () => { if (!pillFrame) pillFrame = requestAnimationFrame(() => { pillFrame = 0; updateActivePill(); }); }, { passive: true });
    window.addEventListener('load', updateActivePill);
})();

// ============================================
// PRIORITY 4: COLLAPSE ALL BUTTONS
// ============================================
(function() {
    document.querySelectorAll('.collapse-all-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const sectionId = btn.dataset.section;
            let container;

            if (sectionId === 'projects') {
                container = document.getElementById('projects');
            } else if (sectionId === 'how-i-think') {
                container = document.getElementById('how-i-think');
            }

            if (!container) return;

            const openDetails = container.querySelectorAll('details[open]');
            openDetails.forEach(d => d.removeAttribute('open'));

            // Brief visual feedback on the button
            const orig = btn.textContent;
            btn.textContent = 'Collapsed';
            setTimeout(() => { btn.textContent = orig; }, 1200);
        });
    });
})();

// ============================================
// MOBILE CASE-STUDY TOGGLES
// On phones each project card shows its header and metrics; the full
// story opens on demand. CSS (≤768px) hides .project-story on cards
// without .story-open and shows the .story-toggle button. At desktop
// widths the button is display:none and every story stays visible.
// ============================================
(function() {
    document.querySelectorAll('.project-card').forEach(card => {
        const story = card.querySelector('.project-story');
        if (!story) return;

        const toggle = document.createElement('button');
        toggle.className = 'story-toggle';
        toggle.textContent = 'View case study';
        toggle.setAttribute('aria-expanded', 'false');

        toggle.addEventListener('click', () => {
            const open = card.classList.toggle('story-open');
            toggle.textContent = open ? 'Close case study' : 'View case study';
            toggle.setAttribute('aria-expanded', String(open));
            if (!open) {
                // Keep the reader anchored on the card they just closed
                navScrollTo(card);
            }
        });

        // The toggle sits between the metrics row and the story
        story.parentNode.insertBefore(toggle, story);
    });
})();
