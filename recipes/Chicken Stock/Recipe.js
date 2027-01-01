const recipeData = {"title":"Chicken Stock","version":"3.0.0","type":"Method","meal":["Method","Stock"],"style":[],"diet":["Gluten Free","Lactose Free"],"hero":["Chicken Carcass"],"keyword":["Simple"]}

//Version 3.0.0






h = new header(`Chicken Stock`,`Method`);
	h.add('This is the only chicken stock recipe you’ll ever need. It’s an excellent all-rounder that can be used for everything from clear soups to rich stews, gravies and creamy sauces. The key is to use chicken frames (carcass) which yields the ideal balance of flavour, nutrients and richness. They are inexpensive and even available at grocery stores these days.');
	h.add('No rinsing or roasting prep, just plonk everything in a pot and let it simmer for a few hours!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','3 hrs');

i = new serving('Yield',2, 'Litres');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient();
	i.add(2000, 'g chicken carcass','raw, note 1');
	i.add(1, ' medium carrot','unpeeled, cut into 4');
	i.add(0.5, ' onion','peeled and halved');
	i.add(1, ' celery stem','cut into 4, with leaves');
	i.add(0.5, ' tbsp black peppercorns');
	i.add(1, ' tbsp apple cider vinegar','note 2');
	i.add(2, ' fresh bay leaves','or 1 dried');
	i.add(2, ' sprigs thyme','or &frac12; tsp dried');
	i.add(3, ' sprigs parsley');
	i.add(3000, 'ml water');

}

m = new method();
	m.add('Place all the ingredients into a 7L stockpot. <note-ref>Note 3.</note-ref>');
	m.add('Bring to a boil on medium high heat. scoop off and discard any foam that collects on the surface with a ladle. <note-ref>This helps make the stock clear.</note-ref>');
	m.add('Turn heat down to low and simmer, uncovered, for 3 hours. <note-ref>The stove should be low enough so the surface is barely rippling and you just get a gentle bubble every now and then. Boiling too rapidly leads to a murky stock.</note-ref>');
	m.add('Using a lid to hold the bones and vegetables in the pot, pour the stock through a fine sieve into another pot or large bowl. <note-ref>You should end up with 2L of stock. If you have mush more than that, reduce by simmering on low, else the stock will be too weak. if you have less than 2L, top up with water.</note-ref>');
	m.add('Measure out into containers for storage and faster cooling. <note-ref>I use 1 cup portions.</note-ref> Allow to cool on the counter then refridgerate. <note-ref>This will make any fat solidify and rise to the surface.</note-ref> Scrape off the fat and discard.');
m = new method('When Using:');
	m.add('This stock is equivalent in strength to store-bought stock, so it can be used 1:1 in any recipe calling for chicken stock.');
	
n = new notes();
	n.add('Chicken frame (bones and cartilage after the meat has been cut off) is economical and readily available here in Sydney (butchers, even grocery stores). It’s my preferred choice because:');
		n.sub('the proportions of meat, bone and residual fat gives an excellent balance of flavour, valuable nutrients and collagen');
		n.sub('it makes a nice clear stock that is an ideal “all rounder”.');
		n.write('Other chicken cuts can be used, but yield stock with different characteristics eg. skin-on bone-in chicken pieces (thighs, drumsticks) will be fattier and murkier.');
		n.write('Carcass of roasted chicken after removing the cooked meat not recommended as it does not yield enough flavour.');
	n.add('Cider vinegar helps extract nutrients out of the bones. You cannot taste it nor does it make the stock sour.');
	n.add('Arrange the bones and vegetables so they fit snugly, but don’t crush / break the bones as this will tend to make the stock murky. The water should just about cover the bones. Don’t worry if they are sticking out a bit, they will collapse as they cook.');
	n.add('Homemade stock is not salted, so it can be massively reduced to make things like jus without becoming too salty. You cannot make fine sauces like jus using store bought stock. Note however that homemade chicken stock has a small amount of natural salt. If you reduce it by say 90% or more, you will begin to taste it. Think of it as natural seasoning!');
		n.write('If desired, add &frac14; tsp salt for every 1 cup homemade chicken stock to match the salt level of store-bought low sodium chicken stock.');
	n.add('Homemade stock will keep for 5 days in the fridge, or for 6 months in the freezer.');
		n.write('When fridge-cold, it becomes gelatinous (jelly-like) from the collagen in the bones. This is good! It means it’s rich with gelatin, which gives the dishes we use it in a luscious, lip-sticking quality. It’s fine to use as a jellied stock, it will immediately melt back to liquid when heated, but sometimes you may need to liquify it to measure.');
		n.write('When storing in the freezer, either thaw overnight in the fridge, microwave, or run the container under hot water to loosen then melt in a saucepan. Sometimes if I’m adding the stock to a simmering liquid I’ll just throw it in frozen! It melts quite quickly and the end result is the same. I use all methods depending on how much time I have.');

n = new nutrition();
	n.energy.cals = 236;
	n.carbs.g = 8;
	n.protein.g = 38;
	n.fat.g = 5;
	n.sfat.g = 1;
	n.chol.mg = 112;
	n.Na.mg = 393;
	n.K.mg = 891;
	n.fibre.g = 2;
	n.sugar.g = 3;
	n.vitA.IU = 5432;
	n.vitC.mg = 10;
	n.Ca.mg = 142;
	n.Fe.mg = 1;
n.show();


