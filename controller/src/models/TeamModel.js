/**
 * Team Data Model
 * Manages team member data
 */
class TeamModel {
    constructor() {
        this.teamMembers = [
            {
                id: 1,
                name: 'Jitendra Kumar Sinha',
                position: 'Investment Professional',
                image: 'assets/img/team/jitendra-kumar-sinha.jpeg',
                bio: '',
                social: {
                    twitter: '#',
                    facebook: '#',
                    instagram: '#',
                    linkedin: '#'
                }
            },
            {
                id: 2,
                name: 'Naaz',
                position: 'Investment Professional',
                image: 'assets/img/team/naaz.jpeg',
                bio: '',
                social: {
                    twitter: '#',
                    facebook: '#',
                    instagram: '#',
                    linkedin: '#'
                }
            }
        ];
    }

    /**
     * Get all team members
     */
    getAllMembers() {
        return this.teamMembers;
    }

    /**
     * Get team member by ID
     */
    getMemberById(id) {
        return this.teamMembers.find(member => member.id === id);
    }
}

export default TeamModel;
