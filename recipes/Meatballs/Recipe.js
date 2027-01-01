const recipeData = {"title":"Meatballs","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Meatballs`,`Main`,`"I never thought it was possible for a meatball to melt in your mouth, until now", says My Family Feast presenter Sean Connolly. Sean watches on as Paula Pacialeo whips up a Calabrese family favourite. Paula usually makes one pile of meat and matches it with an evenly-sized pile of a mixture of breadcrumbs and parmesan cheese or pecorino with cracked pepper.`);

i = new info('Prep Time', '30 min');

 i = new info('Cook Time', '30 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'SBS Food');

i = new ingredient('');
i.add(1000, 'g veal mince<note-ref>Note 2');
i.add(2, ' cups Breadcrumbs');
i.add(2, ' cups Parmesan cheese','grated');
i.add(2, ' eggs');
i.add(1, ' bunch italian parsley<note-ref>chopped');
i.add(2, ' cloves garlic<note-ref>crushed');
i.add('salt & pepper');
i.add(750, 'ml tomato sauce<note-ref>homemade if available');
i.add(0.5, ' bunch basil<note-ref>optional');

m = new method('');
m.add('Combine the meat, cheese, breadcrumbs, eggs, salt & pepper, garlic and parsley. Mix with a kneading action.<note-ref>Adjust the consistency if too dry by adding another egg, or if too wet by adding more breadcrumbs.');
m.add('Add a couple of tablespoons of tomato sauce and roll the mixture into small balls.');
m.add('Place the remaining sauce and basil in a wide pan and bring to a gentle simmer over a low heat. Add the polpette and cook over a low heat for 30 minutes or until just cooked through.');

n = new notes();
n.add('After cooking a meal in the oven, use the dying heat to make breadcrumbs for another occasion. Cut the remains of a loaf of leftover bread into chunks and  leave in oven until dry. Crush and keep in airtight containers.');
n.add('Substitutions:');
n.sub('For some added variety, you can use a mixture of veal and pork.');


