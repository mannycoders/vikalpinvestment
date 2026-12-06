/**
 * Team View
 * Handles team section functionality
 */
class TeamView {
    constructor() {
        this.teamSection = document.querySelector('#team');
        this.teamMembers = document.querySelectorAll('.team-member');
    }

    /**
     * Initialize team section
     */
    initialize() {
        this.setupHoverEffects();
        this.setupSocialLinks();
        this.setupScrollAnimations();
        this.setupMemberModals();
    }

    /**
     * Setup hover effects
     */
    setupHoverEffects() {
        this.teamMembers.forEach(member => {
            member.addEventListener('mouseenter', () => {
                this.animateTeamMember(member, 'enter');
            });
            
            member.addEventListener('mouseleave', () => {
                this.animateTeamMember(member, 'leave');
            });
        });
    }

    /**
     * Animate team member
     */
    animateTeamMember(member, action) {
        const image = member.querySelector('.team-img');
        const socialLinks = member.querySelector('.social-links');
        const info = member.querySelector('.team-info');
        
        if (action === 'enter') {
            image?.style.setProperty('transform', 'scale(1.05)');
            socialLinks?.style.setProperty('opacity', '1');
            socialLinks?.style.setProperty('transform', 'translateY(0)');
            info?.style.setProperty('background', 'rgba(0,123,255,0.9)');
        } else {
            image?.style.setProperty('transform', 'scale(1)');
            socialLinks?.style.setProperty('opacity', '0');
            socialLinks?.style.setProperty('transform', 'translateY(20px)');
            info?.style.setProperty('background', '');
        }
    }

    /**
     * Setup social links
     */
    setupSocialLinks() {
        this.teamMembers.forEach(member => {
            const socialLinks = member.querySelectorAll('.social-link');
            socialLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleSocialLinkClick(link);
                });
            });
        });
    }

    /**
     * Handle social link click
     */
    handleSocialLinkClick(link) {
        const platform = link.dataset.platform;
        const url = link.getAttribute('href');
        const memberName = link.closest('.team-member').querySelector('.team-name')?.textContent;
        
        // Track social link click
        this.trackSocialClick(platform, memberName);
        
        // Open link in new tab
        if (url && url !== '#') {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }

    /**
     * Track social link click
     */
    trackSocialClick(platform, memberName) {
        // Emit analytics event
        const event = new CustomEvent('socialLinkClick', {
            detail: { platform, memberName }
        });
        document.dispatchEvent(event);
    }

    /**
     * Setup scroll animations
     */
    setupScrollAnimations() {
        if (!this.teamSection) return;

        const animatedElements = this.teamSection.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    /**
     * Setup member modals
     */
    setupMemberModals() {
        this.teamMembers.forEach(member => {
            member.addEventListener('click', (e) => {
                if (!e.target.closest('.social-link')) {
                    this.openMemberModal(member);
                }
            });
        });
    }

    /**
     * Open member modal
     */
    openMemberModal(member) {
        const memberData = this.getMemberData(member);
        this.showMemberModal(memberData);
    }

    /**
     * Get member data
     */
    getMemberData(member) {
        return {
            name: member.querySelector('.team-name')?.textContent || '',
            position: member.querySelector('.team-position')?.textContent || '',
            image: member.querySelector('.team-img')?.src || '',
            bio: member.dataset.bio || '',
            social: {
                twitter: member.querySelector('[data-platform="twitter"]')?.href || '#',
                facebook: member.querySelector('[data-platform="facebook"]')?.href || '#',
                instagram: member.querySelector('[data-platform="instagram"]')?.href || '#',
                linkedin: member.querySelector('[data-platform="linkedin"]')?.href || '#'
            }
        };
    }

    /**
     * Show member modal
     */
    showMemberModal(memberData) {
        const modalHTML = this.createMemberModalHTML(memberData);
        
        // Remove existing modal
        const existingModal = document.querySelector('.member-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create and show new modal
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modal = document.querySelector('.member-modal');
        
        // Show modal
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
        
        // Bind modal events
        this.bindModalEvents(modal);
    }

    /**
     * Create member modal HTML
     */
    createMemberModalHTML(memberData) {
        return `
            <div class="member-modal">
                <div class="modal-backdrop"></div>
                <div class="modal-content">
                    <button class="modal-close">&times;</button>
                    <div class="modal-body">
                        <div class="member-image">
                            <img src="${memberData.image}" alt="${memberData.name}">
                        </div>
                        <div class="member-details">
                            <h3 class="member-name">${memberData.name}</h3>
                            <p class="member-position">${memberData.position}</p>
                            <p class="member-bio">${memberData.bio}</p>
                            <div class="member-social">
                                <a href="${memberData.social.twitter}" class="social-link" data-platform="twitter">
                                    <i class="bi bi-twitter"></i>
                                </a>
                                <a href="${memberData.social.facebook}" class="social-link" data-platform="facebook">
                                    <i class="bi bi-facebook"></i>
                                </a>
                                <a href="${memberData.social.instagram}" class="social-link" data-platform="instagram">
                                    <i class="bi bi-instagram"></i>
                                </a>
                                <a href="${memberData.social.linkedin}" class="social-link" data-platform="linkedin">
                                    <i class="bi bi-linkedin"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Bind modal events
     */
    bindModalEvents(modal) {
        const closeBtn = modal.querySelector('.modal-close');
        const backdrop = modal.querySelector('.modal-backdrop');
        
        closeBtn.addEventListener('click', () => {
            this.closeMemberModal(modal);
        });
        
        backdrop.addEventListener('click', () => {
            this.closeMemberModal(modal);
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMemberModal(modal);
            }
        });
    }

    /**
     * Close member modal
     */
    closeMemberModal(modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }

    /**
     * Update team member
     */
    updateMember(memberId, memberData) {
        const member = document.querySelector(`[data-member-id="${memberId}"]`);
        if (!member) return;

        const nameElement = member.querySelector('.team-name');
        const positionElement = member.querySelector('.team-position');
        const imageElement = member.querySelector('.team-img');

        if (nameElement && memberData.name) {
            nameElement.textContent = memberData.name;
        }

        if (positionElement && memberData.position) {
            positionElement.textContent = memberData.position;
        }

        if (imageElement && memberData.image) {
            imageElement.src = memberData.image;
            imageElement.alt = memberData.name;
        }
    }

    /**
     * Get team data
     */
    getTeamData() {
        return Array.from(this.teamMembers).map(member => this.getMemberData(member));
    }
}

export default TeamView;