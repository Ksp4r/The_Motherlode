const recipeData = {"title":"Beef Rendang","version":"2.4.0","type":"Main","meal":["Main"],"style":["Malaysian"],"diet":["Lactose Free","Gluten Free"],"hero":["Beef Chuck"],"keyword":[]}

//Version 2.4.0






h = new header(`Beef Rendang`,`Main`);
	h.add('Beef Rendang is a Malaysian curry and is an extravagantly rich dish that is easy to prepare but takes time and patience to slow cook. Unlike many curries, this is a "dry" curry which means the beef is not swimming in sauce. Though you may think that the sauce is often the best part of a curry, the beef is "fall apart at a touch" tender and covered in a thick, saucy curry which then mixes through the rice so it is not in the least bit "dry"! This can be made in a slow cooker but I recommend making this on the stove for best results.');

i = new info('Prep Time','20 min');

i = new info('Cook Time','3 hrs');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Spice Paste:');
	i.add(12, ' large chillies','Note 1');
	i.add(1, ' small onion','chopped, Note 2');
	i.add(5, ' cloves garlic','minced');
	i.add(3, ' stalks lemongrass','sliced, white part only, Note 3');
	i.add(1.5, ' tbsp fresh galangal','finely chopped, Note 4');
	i.add(1.5, ' tbsp fresh ginger','minced');
	i.add(2, ' tbsp vegetable / canola / peanut oil');

i = new ingredient('Curry:');
	i.add(1000, 'g chuck steak','diced 4cm, Note 5');
	i.add(1, ' tbsp vegetable / canola / peanut oil');
	i.add(1, ' stick cinnamon');
	i.add(0.25, ' tsp clove powder');
	i.add(3, ' star anise');
	i.add(0.5, ' tsp carcamon powder');
	i.add(1, ' stick lemongrass','bottom half only, smashed, Note 6');
	i.add(400, 'ml coconut milk');
	i.add(2, ' tsp tamarind puree / pulp','Note 7');
	i.add(4, ' large kaffir lime leaves','very finely sliced, Note 8');
	i.add(1/3, ' cup desiccated coconut','finely shredded');
	i.add(1, ' tbsp brown sugar / grated palm sugar');
	i.add(1.5, ' tsp salt');

m = new method('');
	m.add('Place Spice Paste ingredients in a small food processor and whizz until fine. ');
	m.add('Heat 1 tbsp oil in a large heavy based pot over high heat. Add half the beef and brown, then remove onto plate. Repeat with remaining beef.');
	m.add('Lower heat to medium low. Add Spice Paste and cook for 2 - 3 minutes until the wetness has reduced and the spice paste darkens.<note-ref>, don’t breathe in too much, the chilli will make you cough!</note-ref>');
	m.add('Add remaining Curry ingredients and beef. Stir to combine.');
	m.add('Bring to simmer, then immediately turn down the heat to low or medium low so the sauce is bubbling very gently.');
	m.add('Put the lid on the pot and leave it to simmer for 1 hr 15 minutes.');
	m.add('Remove lid and check the beef to see how tender it is. You don’t want it to be "fall apart at a touch" at this stage, but it should be quite tender. If it is fall apart already, remove the beef from the pot before proceeding.');
	m.add('Turn up heat to medium and reduce sauce for 30-40 minutes, stirring every now and then at first, then frequently towards the end until the beef browns and the sauce reduces to a paste that coats the beef. ');
	m.add('The beef should now be very tender, fall apart at a touch. If not, add a splash of water and keep cooking. Remove from heat and serve with plain or restaurant style ' + lnk('Coconut Rice') + '.');

n = new notes();
	n.add('<strong>Chillies:</strong> 12 dried chillies or long red fresh chillies (cayenne pepper, seeds in) makes a fairly spicy curry but it’s not "blow your head off" spicy because the long cook time tempers the spiciness. You can adjust the level of spiciness to your taste - use 6 for a mild curry. To reduce spiciness, you can deseed the chilli. If using dried chillies, rehydrate in boiling water.');
	n.add('<strong>Onion:</strong> Use a brown, white or yellow onion about the size of a tennis ball, half a large one or 6 shallots/eschallots chopped.');
	n.add('<strong>Lemongrass:</strong> To prepare, peel the reedy green shell to reveal the softer white part on the bottom half of the lemongrass. Slice the white part and very pale green part only - the green part is too reedy. If lemongrass is hard to come by, you can use paste. 2 tsp in the spice mix and add an extra teaspoon when you add the coconut milk etc. ');
	n.add('Galangal is like ginger, but it has a more sour and peppery flavour. If you Can’t find it, just substitute with more ginger and a grind of black pepper.');
	n.add('<strong>Beef:</strong> You can use any slow cooking cut of beef for this recipe but chuck is best. As with all slow cooked beef recipes, the fattier beef, the juicier the meat will be when cooked. Gravy beef and beef cheeks are also good. Brisket will work but has less fat throughout so not as juicy. It is best to buy one piece and cut it yourself into large cubes about the size of golf balls. Larger cubes are better for this dish because this is not only slow cooked but also cooked down to reduce the sauce to an almost "paste" like consistency and if you use small pieces of beef, they may fall apart and shred in the pot when you stir the curry. It is much easier to handle larger pieces.');
	n.add('Smash the lemongrass to help the flavour infuse into the curry. Use the side of your knife, a meat mallet or a tin.');
	n.add('Tamarind puree is made from tamarind fruit. It is quite tart, but not as sour as lemon. You can buy tamarind puree from the Asian section of large supermarkets in Australia (or Asian grocery stores). If you are using tamarind pulp (sticky block of dried tamarind), soak it in 2 tbsp of hot water and remove the seeds, then use as per recipe directions. You can substitute the tamarind with 2 tsp of vinegar (white or brown, but not balsamic) or lemon juice.');
	n.add('<strong>Kaffir Lime Leaves:</strong> There is no substitute for the earthy lime flavour you get from fresh kaffir lime leaves so I really recommend buying fresh ones. They freeze well, last for ages and are commonly found in many South East Asian dishes. You can substitute with dried kaffir lime leaves. As a last resort, you can use 1 tbsp of lime juice + the rind of 1 lime, but the flavour will not be quite the same.');
	n.add('<strong>Slow Cooker:</strong> To make this in a slow cooker, do the steps up to searing the beef in a pan then pour the contents in your slow cooker. Pour 1/2 cup water into the pan and bring to simmer, making sure to scrape all the brown bits off the bottom of the pan to mix in with the water, then pour the water into the slow cooker (make sure you scrape in as much of the brown bits as you can!). Slow cook on low for 6 hours, then pour the curry into a pot and follow the recipe steps to reduce the sauce.');
	n.add('Once the sauce reduces right down, the oil will separate. Then you end up browning the beef in that oil - this is where the deep brown Rendang colour comes from. Rendang is not a wet, saucy curry, it all reduces down into a sticky paste that coats the beef. By this time, the beef should be "fall apart at a touch" and there will be bits of shredded beef that looks like coconut that stick to the beef.');
	n.add('Simple Lightly Pickled Cucumber Side that goes with this well: Slice cucumbers on the diagonal and place into a bowl. For each cucumber you are using, sprinkle over 1 tsp of rice wine vinegar, a small pinch of salt and white sugar (each). Leave to lightly pickle for at least 20 minutes, up to 24 hours.');
	n.add('Rendang, like other slow cooked things, just gets better with time. Great on the day it’s made, fantastic the next day and the next. Freezes well too.');

n = new nutrition();
	n.energy = 675;
	n.protein.g = 63.4;
	n.fat.g = 42.1;	
	n.sfat.g = 24.7;
	n.chol.mg = 179;
	n.carbs.g = 10.9;
	n.sugar.g = 5.4;
	n.fibre.g = 3.1;
	n.Na.mg = 847;
n.show();
	


