export function Therapy () {
    return (
        <div>
             <About_therapy/>
             <Lecture/>
             <Phase_1/>
             <Phases_2/>
        </div>
    );
}




function About_therapy () {
    return (
        <div className="About">
            <h2> About The Programs</h2>
            <p> Becoming a therapy dog team requires preparation, practice, and teamwork.<br/>
            The <abbr AATS MA />Therapy Dog Team Program is deisigned to help handlers and their dogs prepare or a variety for real world situations. <br/>
            Training includes obedience skills public environment, distractions, and supervised therapy dog visits. </p>
        </div>
    );
}


function Lecture () {
    return (
        <div className="Lecture">
            <h2> AATS MA Therapy Dog Handler Lecture </h2>
            <ul>
                <li> 4 hours seminar acquaints the novice with therapy dog work.</li>
                <li> Discussion includes: A brief history of animal assisted interventions, animal assisted therapy, animal assisted activities,
                    different types of facilities, clientele, and visits, basic canine behavior and characteristics, and insurance considerations.
                </li>
                <li> The public Access Test required for all service dogs is explored so handlers understand the roots of the <abbr AaTs/> Final Evaluation and
                    what is expected to become a Credentialed <abbr AaTs/> Therapy Dog Team. 
                </li>
            </ul>
        </div>
    );
}


function Phase_1 () {
    return (
        <div className="Phases">
            <h4> Phase I Obedience </h4>
            <ul>
                <li> Build the foundation needed for successful therapy dog work.</li>
                <li> The training focuses on obedience skills, distractions, public environments, and preparation for the AATS Final Examination. </li>
                <li> The AATS Final Examination, includes foundation of the Public Access Test, AKC Canine Good Citizen Urban, and Canine Good Citizen Advanced. </li>
                <li> The Final Examination exposes dogs to wheelchairs, walkers, restrict hugs, petting from children, exposes dogs argumentative and loud environment. </li>
                <li> Approximate training time: 6+ weeks, with additional practice time is when is when needed.</li>
            </ul>
        </div>
    );
}



function Phases_2 () {
    return (
        <div className="PhasesII">
            <h3> Phase II Shadowing</h3>
            <ul>
                <li> The Therapy Dog Teams will put training into practice during real therapy dog visits with a mentor <abbr AATS MA /> Therapy Dog Team.</li>
                <li> Teams complete four visits at different locations with different mentors to gain practice experience and confidence.</li>
                <li> These real-world applications, partnered with an experienced mentor are critical to create polished and professional human
                    and canine partners. 
                </li>
            </ul>
        </div>
    );
}


