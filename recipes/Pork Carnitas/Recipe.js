const recipeData = {"title":"Pork Carnitas","version":"2.4.0","type":"Method","meal":["Method"],"style":["Mexican"],"diet":["Nut Free","Gluten Free","Lactose Free"],"hero":["Pork Shoulder"],"keyword":["Slow Cooker","Pressure Cooker"]}

//Version 2.4.0
h = new header(`Pork Carnitas`,`Main`);
	h.add(`These carnitas capture that elusive combination of flavourful, juicy AND crispiness. Pan frying to get the golden bits is not optional! Broiling/grilling will not produce the same results. Stuff them in tacos for an authentic Carnitas Tacos experience, see notes for other uses!`);

i = new info(`Prep Time`, `15 min`);

i = new info(`Cook Time`,`6 hrs`);

i = new serving(`Yield`, 10, `Serves`);

i = new info(`Derivative`,`RecipeTin Eats`);

i = new ingredient(``);
	i.add(2000, `g pork shoulder`,`skinless, boneless, note 1`);
	i.add(2.5, ` tsp salt`);
	i.add(1, ` tsp black pepper`);
	i.add(1, ` onion`,`chopped`);
	i.add(1, ` jalapeno`,`deseeded, chopped`);
	i.add(4, ` cloves garlic`,`minced`);
	i.add(0.75, ` cup orange juice`,`~2 oranges`);

i = new ingredient(`Rub:`);
	i.add(1, ` tbsp dried oregano`);
	i.add(2, ` tsp ground cumin`);
	i.add(1, ` tbsp olive oil`);

m = new method(``);
	m.add(`Rinse and dry the pork shoulder, rub all over with salt and pepper.`);
	m.add(`Combine the Rub ingredients then rub all over the pork.`);
	m.add(`Place the pork in a slow cooker (fat cap up), top with the onion, jalapeño, minced garlic (don't worry about spreading it) and squeeze over the juice of the oranges.`);
	m.add(`Slow Cook on low for 10 hours or on high for 7 hours.<note-ref> Note 2 for other cook methods.`);
	m.add(`Pork should be tender enough to shred. Remove from slow cooker and let cool slightly. Then shred using two forks.<note-ref> Optional: Skim off the fat from the juices remaining in the slow cooker and discard. `);
	m.add(`If you have a lot more than 2 cups of juice, then reduce it down to about 2 cups. The liquid will be salty, it is the seasoning for the pork. Set liquid aside - don't bother straining onion etc, it's super soft.`);

m = new method(`To Crisp:`);
	m.add(`Heat 1 tbsp of oil in a large non stick pan or well seasoned skillet over high heat. Spread pork in the pan, drizzle over some juices. Wait until the juices evaporate and the bottom side is golden brown and crusty. Turn and just briefly sear the other side.<note-ref> You don't want to make it brown all over because then it's too crispy, need tender juicy bits.`);
	m.add(`Remove pork from skillet. Repeat in batches (takes me 4 batches) - don't crowd the pan.`);
	m.add(`Just before serving, drizzle over more juices and serve hot, stuffed in tacos.`);

n = new notes();
	n.add(`Use pork with the skin removed but leaving some of the fat cap on. The fat adds juiciness to the carnitas - and excess fat can be skimmed off later.`);
	n.add(`<strong>Different sizes:</strong> Recipe fine as is for 1.7 - 2.5kg pork. If larger / smaller, scale recipe and the other ingredients will change. These are boneless pork weights (add &frac12;kg for bone):`);
		n.sub(`1 - 1.5 kg: 8 hours on low.`);
		n.sub(`1.5 - 3 kg: Cook time per recipe. `);
		n.sub(`3 - 4 kg: Use large oval slow cooker, 12 hours on low.`);
	n.add(`Other Cooking Methods:`);
		n.sub(`<strong>Electric pressure cooker or Instant Pot:</strong> 1 hour 30 minutes on high. Let pressure release naturally. Proceed with Step 5 of recipe. `);
		n.sub(`<strong>Stove pressure cooker:</strong> Use a rack or balls of scrunched up foil to elevate it from the base OR add 3/4 cup of water. Cook 1 h 30 minutes. Proceed with Step 5 of recipe.`);
		n.sub(`<strong>Oven:</strong> Follow recipe but put pork in roasting pan. Add 2 cups water around pork. Cover tightly with foil, roast in 160&deg;C oven for 2 hours, then roast for a further 1 - 1.5 hours uncovered. Add more water if the liquid dries out too much. You should end up with 1&frac12; - 2 cups of liquid when it finishes cooking, and you can skip the pan frying step because you will get a nice brown crust on your pork. Shred pork then drizzle with juices.`);
	n.add(`Carnitas Recipes:`);
		n.sub(lnk(`Pork Carnitas Express Taco Soup`));
		n.sub(lnk(`Pork Carnitas Enchiladas`));
		n.sub(lnk(`Lasagna Enchilada Stack`));
		n.sub(lnk(`Pork Carnitas Quesadillas with Caramelised Onion`));
		n.sub(lnk(`Pork Carnitas Sliders`));
n.label(`Storage & Making Ahead:`);
	n.add(`Crispiness is retained very well, main thing is loss of moisture as meat cools <note-ref>(happens with all meat, shredded meat cools faster).`);
	n.add(`<strong>Best way to store:</strong> Shred pork but don't pan fry. Keep pork and juice separate, refrigerate up to 3 days or freeze up to 3 months <note-ref>(for freezer, I put pork in containers/ bags and put juice in ziplock bags in the same container). Gently reheat juice to make it pourable (congeals when cold). Pan fry per recipe, drizzling with juice.`);
	n.add(`<strong>Storing leftovers after pan frying:</strong> Keeps extremely well, but tends to lose juiciness when it cools down. Just drizzle with juice, cover with cling wrap and reheat - the crispy bits hold up very well. It's not quite as crispy as when cooked fresh, but still seriously tasty.`);
	n.add(`<strong>Brown pork a few hours ahead / keep warm:</strong> Works extremely well. Brown pork per recipe, then transfer to slow cooker on warm setting or food warmer and drizzle generously with juices to keep it moist. Cover loosely. As long as the pork is warm when served, it's really juicy. The crispiness holds up extremely well.`);

n = new nutrition();
	n.serve = 205;
	n.energy = 578;
	n.protein.g = 45;
	n.fat.g = 42;
	n.sfat.g = 15;
	n.chol.mg = 173;
	n.carbs.g = 1.7;
	n.sugar.g = 0.5;
	n.Fe.mg = 2.9;
	n.Na.mg = 616;
	n.K.mg = 664;
	n.Ca.mg = 60;
	n.vitA.IU = 40;
	n.vitC.mg = 4.3;
n.show();


