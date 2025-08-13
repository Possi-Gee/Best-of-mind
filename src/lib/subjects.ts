import type { LucideIcon } from "lucide-react";
import { Landmark, Sigma, FlaskConical, Milestone } from "lucide-react";

export interface Topic {
  id: string;
  title: string;
  overview: string;
  notes: string;
  resources: {
    name: string;
    type: 'PDF' | 'Video' | 'Link';
    url: string;
  }[];
}

export interface Subject {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  colorClass: string;
  topics: Topic[];
}

export const subjects: Subject[] = [
  {
    id: "social-studies",
    name: "Social Studies",
    icon: Landmark,
    description: "Explore history, geography, and civics.",
    colorClass: 'from-blue-500 to-indigo-600',
    topics: [
      { 
        id: "world-war-2", 
        title: "World War II", 
        overview: "A comprehensive study of the global conflict that lasted from 1939 to 1945, involving the great powers of the world.",
        notes: `World War II was the deadliest conflict in human history, marked by 70 to 85 million fatalities. It was a total war, which directly involved more than 100 million people from more than 30 countries.

Causes of the War:
- Treaty of Versailles: The harsh terms imposed on Germany after WWI, including massive reparations and the 'War Guilt Clause', caused deep resentment.
- Rise of Fascism and Nazism: Aggressive, nationalistic ideologies took hold in Italy (Mussolini) and Germany (Hitler). Hitler's desire for 'Lebensraum' (living space) drove expansionist policies.
- Appeasement: Britain and France initially adopted a policy of appeasement, allowing Hitler to annex territories like Austria and the Sudetenland in the hope of avoiding another war.
- Invasion of Poland: Germany's invasion of Poland on September 1, 1939, was the final trigger, leading Britain and France to declare war.

Major Theaters of War:
1. European Theater:
   - The Blitzkrieg: Germany's 'lightning war' tactic quickly overwhelmed Poland, Denmark, Norway, Belgium, the Netherlands, and France.
   - Battle of Britain (1940): An air campaign waged by the Luftwaffe against the United Kingdom. The RAF's victory prevented a German invasion.
   - Operation Barbarossa (1941): Germany's massive invasion of the Soviet Union, opening the Eastern Front, the largest theater of war in history. The Battle of Stalingrad (1942-43) was a decisive turning point, marking the beginning of the end for the Third Reich.
   - D-Day (June 6, 1944): The Allied invasion of Normandy, which opened a second front in Western Europe and led to the liberation of France.
   - Battle of the Bulge (1944-45): Germany's last major offensive on the Western Front.

2. Pacific Theater:
   - Pearl Harbor (December 7, 1941): A surprise military strike by the Imperial Japanese Navy Air Service upon the United States against the naval base at Pearl Harbor, Hawaii Territory. This act led to the U.S. formally entering the war.
   - Battle of Midway (1942): A decisive naval battle that was a major turning point in the Pacific War. The U.S. Navy inflicted irreparable damage on the Japanese fleet.
   - Island Hopping: The Allied strategy of bypassing heavily fortified Japanese positions and instead concentrating on strategically important islands that were not well defended but capable of supporting the drive to the main islands of Japan.
   - Atomic Bombs: The war in the Pacific ended after the U.S. dropped atomic bombs on Hiroshima (August 6, 1945) and Nagasaki (August 9, 1945), leading to Japan's surrender on September 2, 1945.

The Holocaust:
The systematic, state-sponsored persecution and murder of six million Jews by the Nazi regime and its collaborators. Other groups were also targeted, including Roma, Poles, disabled people, and political opponents.

Consequences of the War:
- Creation of the United Nations (UN) to foster international co-operation and prevent future conflicts.
- The beginning of the Cold War between the two emerging superpowers: the United States and the Soviet Union.
- The division of Germany and the city of Berlin into four occupied zones.
- Decolonization: The war weakened European colonial powers, accelerating the process of decolonization in Asia and Africa.
- Economic recovery and the Marshall Plan in Europe.`,
        resources: [
          { name: "WWII Timeline.pdf", type: 'PDF', url: '#' },
          { name: "Crash Course History: WWII", type: 'Video', url: '#' },
        ]
      },
      {
        id: "cold-war",
        title: "The Cold War",
        overview: "A period of geopolitical tension between the United States and the Soviet Union and their respective allies, the Western Bloc and the Eastern Bloc.",
        notes: `The Cold War (1947–1991) was a sustained state of political and military tension between powers in the Western Bloc (the United States, its NATO allies and others) and powers in the Eastern Bloc (the Soviet Union and its allies in the Warsaw Pact).

Key Concepts:
- Iron Curtain: A term coined by Winston Churchill to describe the political boundary dividing Europe into two separate areas from the end of World War II in 1945 until the end of the Cold War in 1991.
- Containment: A U.S. policy using numerous strategies to prevent the spread of communism abroad. A component of the Cold War, this policy was a response to a series of moves by the Soviet Union to enlarge its communist sphere of influence in Eastern Europe, China, Korea, and Vietnam.
- Truman Doctrine (1947): The principle that the US should give support to countries or peoples threatened by Soviet forces or communist insurrection.
- Marshall Plan (1948): A U.S. program providing aid to Western Europe following the devastation of World War II.

Proxy Wars:
The two superpowers avoided direct military conflict, instead supporting opposing sides in regional conflicts.
- Korean War (1950-1953): A war between North Korea (with the support of China and the Soviet Union) and South Korea (with the support of the United Nations, principally the United States).
- Vietnam War (1955-1975): A long, costly and divisive conflict that pitted the communist government of North Vietnam against South Vietnam and its principal ally, the United States.
- Soviet-Afghan War (1979-1989): A conflict wherein insurgent groups known as the mujahideen, as well as smaller Maoist groups, fought a nine-year guerrilla war against the Soviet Army and the Democratic Republic of Afghanistan government. The mujahideen were backed by the US.

The Arms Race & Space Race:
- Arms Race: A competition for supremacy in nuclear warfare between the United States, the Soviet Union, and their respective allies during the Cold War.
- Mutually Assured Destruction (MAD): A doctrine of military strategy and national security policy in which a full-scale use of nuclear weapons by two or more opposing sides would cause the complete annihilation of both the attacker and the defender.
- Space Race: A 20th-century competition between two Cold War rivals, the Soviet Union (USSR) and the United States (US), for supremacy in spaceflight capability. It had its origins in the ballistic missile-based nuclear arms race between the two nations following World War II.

End of the Cold War:
- DÃ©tente: A period of improved relations between the United States and the Soviet Union that began tentatively in 1971.
- Glasnost (openness) and Perestroika (restructuring): Policies introduced by Soviet leader Mikhail Gorbachev in the late 1980s that led to greater political freedom and economic reform.
- Fall of the Berlin Wall (1989): The symbolic end of the Iron Curtain.
- Dissolution of the Soviet Union (1991): The official end of the Cold War.`,
        resources: []
      }
    ],
  },
  {
    id: "math",
    name: "Math",
    icon: Sigma,
    description: "Master algebra, geometry, and calculus.",
    colorClass: 'from-red-500 to-orange-600',
    topics: [
      { 
        id: "algebra-1", 
        title: "Algebra 1", 
        overview: "An introduction to the fundamental concepts of algebra, including variables, equations, and functions.",
        notes: `Algebra 1 is the foundation for all higher-level mathematics.

1.  Variables and Expressions:
    -   Variable: A symbol (usually a letter) used to represent a number.
    -   Expression: A combination of numbers, variables, and operations. Example: 3x + 5.

2.  Solving Linear Equations:
    -   Goal: Isolate the variable on one side of the equation.
    -   Use inverse operations (addition/subtraction, multiplication/division).
    -   Example: Solve 2x - 4 = 10
        -   Add 4 to both sides: 2x = 14
        -   Divide by 2: x = 7

3.  Inequalities:
    -   Symbols: < (less than), > (greater than), â‰¤ (less than or equal to), â‰¥ (greater than or equal to).
    -   Solving is similar to equations, but if you multiply or divide by a negative number, you must flip the inequality sign.
    -   Example: Solve -3x + 2 > 11
        -   Subtract 2: -3x > 9
        -   Divide by -3 and flip sign: x < -3

4.  Graphing Linear Equations:
    -   Standard Form: y = mx + b
    -   m = slope (rise/run)
    -   b = y-intercept (the point where the line crosses the y-axis).

5.  Systems of Equations:
    -   Two or more equations with the same variables.
    -   Methods for solving:
        -   Graphing: Find the point of intersection.
        -   Substitution: Solve one equation for one variable and substitute it into the other equation.
        -   Elimination: Add or subtract the equations to eliminate one variable.

6.  Polynomials:
    -   An expression of one or more terms (monomials).
    -   Operations: Add, subtract, multiply, and divide polynomials.
    -   Factoring: The reverse of multiplying. Finding what to multiply together to get an expression.
        -   Greatest Common Factor (GCF)
        -   Difference of Squares: aÂ² - bÂ² = (a - b)(a + b)
        -   Trinomials: xÂ² + bx + c = (x + p)(x + q) where p+q=b and p*q=c.

7.  Quadratic Equations:
    -   Standard Form: axÂ² + bx + c = 0
    -   Can be solved by:
        -   Factoring
        -   Completing the square
        -   Quadratic Formula: x = [-b Â± âˆš(bÂ² - 4ac)] / 2a`,
        resources: [
          { name: "Algebra Formulas Sheet.pdf", type: 'PDF', url: '#' },
        ]
      },
      {
        id: "geometry-basics",
        title: "Geometry Basics",
        overview: "An introduction to the basic principles of geometry, including points, lines, angles, and shapes.",
        notes: `Geometry is the branch of mathematics concerned with properties of space.

1.  Points, Lines, and Planes:
    -   Point: A location in space. It has no dimension.
    -   Line: A straight path of points that extends infinitely in two directions.
    -   Plane: A flat surface that extends infinitely in all directions.

2.  Angles:
    -   Formed by two rays with a common endpoint (vertex).
    -   Types of Angles:
        -   Acute: Less than 90Â°.
        -   Right: Exactly 90Â°.
        -   Obtuse: Greater than 90Â° but less than 180Â°.
        -   Straight: Exactly 180Â°.
    -   Complementary Angles: Two angles that add up to 90Â°.
    -   Supplementary Angles: Two angles that add up to 180Â°.

3.  Polygons:
    -   A closed figure made up of line segments.
    -   Classified by the number of sides (Triangle, Quadrilateral, Pentagon, Hexagon, etc.).
    -   Regular Polygon: All sides and angles are equal.

4.  Triangles:
    -   Sum of angles is always 180Â°.
    -   Classified by sides: Equilateral (3 equal sides), Isosceles (2 equal sides), Scalene (no equal sides).
    -   Classified by angles: Acute, Right, Obtuse.
    -   Pythagorean Theorem (for right triangles only): aÂ² + bÂ² = cÂ², where a and b are the legs and c is the hypotenuse.

5.  Quadrilaterals:
    -   Sum of angles is always 360Â°.
    -   Types:
        -   Parallelogram: Opposite sides are parallel.
        -   Rectangle: A parallelogram with four right angles.
        -   Square: A rectangle with four equal sides.
        -   Rhombus: A parallelogram with four equal sides.
        -   Trapezoid: Has exactly one pair of parallel sides.

6.  Circles:
    -   Radius (r): The distance from the center to any point on the circle.
    -   Diameter (d): The distance across the circle through the center (d = 2r).
    -   Circumference (Perimeter): C = 2Ï€r or C = Ï€d.
    -   Area: A = Ï€rÂ².`,
        resources: []
      },
    ],
  },
  {
    id: "science",
    name: "Science",
    icon: FlaskConical,
    description: "Discover biology, chemistry, and physics.",
    colorClass: 'from-green-500 to-teal-600',
    topics: [
      { 
        id: "photosynthesis", 
        title: "Photosynthesis", 
        overview: "Learn how plants use sunlight, water, and carbon dioxide to create their own food and release oxygen.",
        notes: `Photosynthesis is the process used by plants, algae, and certain bacteria to convert light energy into chemical energy, through a process that converts carbon dioxide and water into glucose (sugar) and oxygen.

Overall Chemical Equation:
6COâ‚‚ (Carbon Dioxide) + 6Hâ‚‚O (Water) --(Light Energy)--> Câ‚†Hâ‚ â‚‚Oâ‚† (Glucose) + 6Oâ‚‚ (Oxygen)

Key Components:
-   Chloroplasts: The organelles within plant cells where photosynthesis takes place.
-   Chlorophyll: The green pigment inside chloroplasts that absorbs light energy. It absorbs red and blue light most effectively and reflects green light, which is why plants appear green.
-   Stomata: Small pores on the surface of leaves that allow for gas exchange (COâ‚‚ in, Oâ‚‚ out).

Two Stages of Photosynthesis:
1.  Light-Dependent Reactions:
    -   Location: Thylakoid membranes within the chloroplasts.
    -   Requires light energy.
    -   Water is split (photolysis) to release oxygen (Oâ‚‚), protons (H+), and electrons (e-).
    -   Light energy is captured and used to create two energy-carrying molecules: ATP (adenosine triphosphate) and NADPH (nicotinamide adenine dinucleotide phosphate).
    -   Summary: Converts light energy into chemical energy (ATP and NADPH).

2.  Calvin Cycle (Light-Independent Reactions):
    -   Location: Stroma, the fluid-filled space within the chloroplasts.
    -   Does not directly require light, but depends on the products of the light reactions (ATP and NADPH).
    -   Carbon dioxide from the atmosphere is 'fixed' into organic molecules.
    -   The chemical energy from ATP and NADPH is used to convert COâ‚‚ into glucose (Câ‚†Hâ‚ â‚‚Oâ‚†).
    -   Summary: Uses the chemical energy from the light reactions to synthesize sugar.

Factors Affecting the Rate of Photosynthesis:
-   Light Intensity: As light intensity increases, the rate of photosynthesis increases, up to a saturation point.
-   Carbon Dioxide Concentration: Similar to light, more COâ‚‚ increases the rate, up to a point.
-   Temperature: Photosynthesis has an optimal temperature range. Too hot or too cold, and the enzymes involved will not function properly, slowing the rate.
-   Water Availability: A shortage of water can slow or stop photosynthesis.
-   Wavelength of Light: Photosynthesis rates are highest under blue-violet and red light.`,
        resources: [
          { name: "Photosynthesis Diagram.pdf", type: 'PDF', url: '#' },
          { name: "Amoeba Sisters: Photosynthesis", type: 'Video', url: '#' },
        ]
      },
      {
        id: "cellular-respiration",
        title: "Cellular Respiration",
        overview: "The process by which organisms combine oxygen with foodstuff molecules, diverting the chemical energy in these substances into life-sustaining activities.",
        notes: `Cellular Respiration is the process that releases energy (ATP) by breaking down glucose and other food molecules in the presence of oxygen. It's the complementary process to photosynthesis.

Overall Chemical Equation:
Câ‚†Hâ‚ â‚‚Oâ‚† (Glucose) + 6Oâ‚‚ (Oxygen) --> 6COâ‚‚ (Carbon Dioxide) + 6Hâ‚‚O (Water) + ATP (Energy)

Location:
-   Takes place in the cytoplasm and mitochondria of eukaryotic cells.

Three Main Stages:
1.  Glycolysis ("splitting sugars"):
    -   Location: Cytoplasm.
    -   Anaerobic (does not require oxygen).
    -   A 6-carbon glucose molecule is broken down into two 3-carbon molecules of pyruvate.
    -   Net production: 2 ATP and 2 NADH.

2.  Krebs Cycle (or Citric Acid Cycle):
    -   Location: Mitochondrial matrix.
    -   Aerobic (requires oxygen, indirectly).
    -   The pyruvate from glycolysis is further broken down.
    -   For each glucose molecule, the cycle turns twice.
    -   Production (per glucose): 2 ATP, 6 NADH, 2 FADHâ‚‚, and 4 COâ‚‚ (which is exhaled).

3.  Electron Transport Chain (ETC) & Oxidative Phosphorylation:
    -   Location: Inner mitochondrial membrane.
    -   Aerobic (directly requires oxygen).
    -   The high-energy electrons from NADH and FADHâ‚‚ are passed along a series of protein complexes.
    -   As electrons are passed, their energy is used to pump protons (H+) across the membrane, creating a proton gradient.
    -   Chemiosmosis: Protons flow back across the membrane through an enzyme called ATP synthase, which generates a large amount of ATP.
    -   Oxygen acts as the final electron acceptor at the end of the chain, combining with electrons and protons to form water.
    -   Production: About 32-34 ATP.

Total ATP Yield:
-   Approximately 36-38 ATP molecules per one molecule of glucose.

Anaerobic Respiration (Fermentation):
-   Occurs when oxygen is not available.
-   Follows glycolysis.
-   Purpose: To regenerate NAD+ so that glycolysis can continue to produce a small amount of ATP.
-   Types:
    -   Lactic Acid Fermentation (in muscle cells): Pyruvate is converted to lactic acid.
    -   Alcoholic Fermentation (in yeast): Pyruvate is converted to alcohol and COâ‚‚.`,
        resources: []
      },
    ],
  },
  {
    id: "english",
    name: "English",
    icon: Milestone,
    description: "Enhance reading, writing, and literature skills.",
    colorClass: 'from-yellow-500 to-amber-600',
    topics: [
       { 
        id: "shakespeare", 
        title: "Shakespeare's Tragedies", 
        overview: "An analysis of William Shakespeare's most famous tragic plays, such as Hamlet, Macbeth, and Romeo and Juliet.",
        notes: `William Shakespeare's tragedies are a cornerstone of Western literature, exploring profound themes of human nature.

Common Elements of Shakespearean Tragedy:
-   Tragic Hero: A protagonist of high status whose downfall is brought about by a combination of a personal failing (tragic flaw or 'hamartia') and external circumstances (fate).
-   Tragic Flaw (Hamartia): A flaw in the character of the protagonist that brings the protagonist to ruin or sorrow. Examples include ambition (Macbeth), indecisiveness (Hamlet), and jealousy (Othello).
-   Supernatural Elements: Ghosts, witches, and prophecies often play a role in influencing the characters' actions and foreshadowing events.
-   Internal and External Conflicts: The hero struggles with their own conscience as well as with outside forces.
-   Catharsis: The audience experiences a purging of emotions (pity and fear) at the end of the play, leaving them with a sense of relief and understanding.
-   Restoration of Order: The play ends with the death of the protagonist and the restoration of social and political order.

Key Tragedies:
1.  *Hamlet*:
    -   Protagonist: Prince Hamlet of Denmark.
    -   Tragic Flaw: Indecisiveness, procrastination, melancholy.
    -   Plot: The ghost of Hamlet's father appears and reveals he was murdered by Hamlet's uncle, Claudius, who has now married Hamlet's mother. Hamlet seeks revenge but struggles with the moral and philosophical implications of the act.
    -   Key Quote: "To be, or not to be, that is the question."

2.  *Macbeth*:
    -   Protagonist: Macbeth, a Scottish general.
    -   Tragic Flaw: Unchecked ambition.
    -   Plot: Three witches prophesy that Macbeth will be king. Spurred on by this and his wife, Lady Macbeth, he murders King Duncan and takes the throne. Guilt and paranoia consume him, leading to more bloodshed and his eventual downfall.
    -   Key Quote: "Is this a dagger which I see before me, The handle toward my hand?"

3.  *Romeo and Juliet*:
    -   Protagonists: Romeo Montague and Juliet Capulet.
    -   Tragic Flaw: Haste, impetuousness, acting on emotion without thought.
    -   Plot: The children of two warring families fall in love. Their secret marriage and attempts to be together are thwarted by fate, feuds, and miscommunication, leading to their tragic suicides.
    -   Key Quote: "For never was a story of more woe / Than this of Juliet and her Romeo."

Literary Devices:
-   Soliloquy: A speech where a character speaks their thoughts aloud, alone on stage.
-   Aside: A brief comment made by a character directly to the audience, unheard by other characters.
-   Dramatic Irony: When the audience knows something the characters do not.
-   Foil: A character who contrasts with another character (usually the protagonist) to highlight particular qualities of the other character. (e.g., Laertes is a foil to Hamlet).`,
        resources: [
          { name: "Intro to Shakespeare.pdf", type: 'PDF', url: '#' },
        ]
      },
       {
         id: "literary-devices",
         title: "Literary Devices",
         overview: "Understand the techniques writers use to create specific artistic and narrative effects.",
         notes: `Literary devices are techniques that writers use to convey a deeper meaning that goes beyond what's on the page.

1.  Figurative Language:
    -   Simile: A comparison between two unlike things using "like" or "as". (e.g., "She is as innocent as an angel.")
    -   Metaphor: A direct comparison between two unlike things without using "like" or "as". (e.g., "Her heart is a block of ice.")
    -   Personification: Giving human qualities or abilities to inanimate objects or animals. (e.g., "The wind whispered through the trees.")
    -   Hyperbole: An extreme exaggeration used for emphasis or humor. (e.g., "I'm so hungry I could eat a horse.")
    -   Onomatopoeia: A word that imitates the sound it represents. (e.g., "buzz," "thump," "hiss").

2.  Sound Devices:
    -   Alliteration: The repetition of the same consonant sounds at the beginning of words that are close together. (e.g., "Peter Piper picked a peck of pickled peppers.")
    -   Assonance: The repetition of vowel sounds within words. (e.g., "The rain in Spain falls mainly on the plain.")
    -   Consonance: The repetition of consonant sounds within or at the end of words. (e.g., "Mike likes his new bike.")

3.  Narrative and Plot Devices:
    -   Foreshadowing: Hints or clues about what will happen later in the story.
    -   Flashback: An interruption in the present action of a plot to show events that happened at an earlier time.
    -   Irony:
        -   Verbal Irony: Saying the opposite of what you mean (sarcasm is a form of this).
        -   Situational Irony: When the outcome of a situation is the opposite of what was expected.
        -   Dramatic Irony: When the audience knows more than the characters.
    -   Symbolism: The use of objects, people, or ideas to represent something else. (e.g., a dove represents peace).
    -   Imagery: Language that appeals to the five senses (sight, sound, smell, taste, touch). It helps to create a mental picture for the reader.

4.  Character Devices:
    -   Protagonist: The main character.
    -   Antagonist: The character or force in conflict with the protagonist.
    -   Foil: A character who contrasts with the protagonist to highlight their traits.`,
         resources: []
       }
    ]
  },
];

export const getSubjectById = (id: string) => subjects.find(s => s.id === id);

export const getTopicById = (subjectId: string, topicId: string) => {
    const subject = getSubjectById(subjectId);
    return subject?.topics.find(t => t.id === topicId);
}
