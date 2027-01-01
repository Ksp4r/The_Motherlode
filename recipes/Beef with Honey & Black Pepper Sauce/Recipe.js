const recipeData = {"title":"Beef with Honey & Black Pepper Sauce","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Beef with Honey & Black Pepper Sauce`,`Main`,`Copycat of restaurant style Chinese Beef with Honey and Black Pepper Sauce. Very fast and easy to make - it’s on the table in 15 minutes! The sauce is absolutely divine - sticky, sweet, salty and with a subtle burst of heat from the black pepper. `);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

{let i = new ingredient('Sauce:');
	i.add(2.5, ' tbsp soy sauce<note-ref>, Note 1</note-ref>');
	i.add(3, ' tbsp honey');
	i.add(1.5, ' tbsp oyster sauce / Hoisin sauce');
	i.add(1.5, ' tbsp chinese cooking wine<note-ref>, Note 2</note-ref>');
	i.add(2, ' tbsp water');
	i.add(0.5, ' tsp black pepper');
i = new ingredient('Stir Fry:');
	i.add(2, ' tbsp peanut / vegetable / canola oil');
	i.add(1, ' clove garlic<note-ref>, finely minced</note-ref>');
	i.add(0.5, ' onion<note-ref>, peeled and sliced</note-ref>');
	i.add(500, 'g tenderloin<note-ref>, thinly sliced, Note 3</note-ref>');
}


m = new method('');
m.add('Mix the Sauce ingredients in a bowl.');
m.add('Heat the oil in a wok or large heavy based skillet over high heat until it is smoking.');
m.add('Add the onion and garlic and cook for 1 minute or until the onion becomes translucent. Keep it moving so the garlic Doesn’t burn.');
m.add('Add the beef and stir fry for 1 minute until just cooked to your liking, then remove into bowl.');
m.add('Turn the heat down to medium high, pour in Sauce - it will start simmering very quickly! Let it cook for 1 minute or so until it becomes syrupy - the bubbles will be larger and caramel colour.');
m.add('Add the beef and onion back into the wok, along with any juices pooled on the plate. Toss in the sauce until just warmed through - 1 minute at most. don’t overcook the beef - that would be tragic!');
m.add('Serve immediately with rice - or for a low carb, low cal option, try ' + lnk('Cauliflower Rice',' Cauliflower Rice!'));

n = new notes();
n.add('Soy Sauce - Use ordinary all purpose soy sauce or light soy sauce. Do not use dark soy sauce - flavour too intense.');
n.add('Chinese cooking wine is an essential ingredient for making a truly "restaurant standard" Chinese stir fries. Substitute with Mirin, cooking sake or dry sherry. Non alcoholic substitute - sub both the cooking wine AND water with low sodium chicken broth/stock, reduce soy sauce to 2 tbsp.');
n.add('As with all stir fries, this cooks very quickly so you need to use a decent cut of beef for it. Rule of thumb: if you’d serve it as a steak, you can stir fry it.  Rump, flank, sirloin/strip/Porterhouse (same thing), t-bone and scotch fillet/boneless rib eye are excellent for this recipe.  Slow cooking cuts, like chuck, are not suitable unless you tenderise it (see How to tenderise beef the Chinese restaurant way). ');
n.add('Slice the beef against the grain. When you look at the beef, you will notice that the fibres are mostly going in one direction.  Place the beef in front of you so the fibres are going left to right.  Then cut through the fibres i.e. cut perpendicular to the direction of the fibres (see here for illustrative image). Cutting it this way makes the beef more tender!'); 
n.add(' Terrific with pork, chicken and turkey (finely sliced).');

n = new nutrition();
n.energy.cals = 473.68;
n.protein.g = 24.21;
n.fat.g = 34.34;
n.sfat.g = 12.39;
n.chol.g = 87.5;
n.carbs.g = 16.02;
n.sugar.g = 13.77;
n.fibre.g = 0.32;
n.Fe.g = 3.27;
n.Na.mg = 876.12;
n.K.mg = 423.93;
n.Ca.mg = 11.91;
n.vitC.mg = 1.25;
n.show();



