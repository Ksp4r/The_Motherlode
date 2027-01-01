const recipeData = {"title":"Extra Crispy Tiropita Rolls","version":"2.3.1","type":"Side","meal":["Side","Snack"],"style":[],"diet":[],"hero":["Phyllo"],"keyword":[]}

//Version 2.3.1






h = new header(`Extra Crispy Tiropita Rolls`,`Side`);
	h.add('These extra crispy Tiropita Rolls require only 6 ingredients and 15 minutes of baking. Great to serve on any type of gathering.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 8, 'Rolls');

i = new info('Derivative','Real Greek Recipes');

i = new ingredient('For the Filling:');
	i.add(260, 'g feta','crumbled');
	i.add(120, 'ml milk');
	i.add(1, ' egg');
	i.add(4, ' tbsp fine semolina');
	
i = new ingredient('For the Tiropita Rolls:');
	i.add(8, ' Phyllo pastry sheets','defrosted');
	i.add('Olive oil');

m = new method('Prepare the Filling:');
	m.add('In a mixing bowl, combine all the ingredients for the filling and set aside.');
	
m = new method('Prepare the Phyllo:');
	m.add('On a clean, dry work surface, place one sheet of phyllo and brush gently with olive oil. Place another sheet on top and brush again with oil.');
	
m = new method('Assemble & Bake:');
	m.add('On the short side of the sheet, place a 2 - 3 cm thick lining of filling, leaving a small gap at each end. Fold the phyllo over to cover the filling, fold the long sides over to secure each end, and start rolling the sheet all the way through to form a log. Place in a large, well greased pan or baking tray. Repeat to form 8 rolls.');
		m.active.append(helper('Tiropita Rolling.webp','image'));
	m.add('Brush each roll all over with oil and prick each roll a few times with a toothpick. <note-ref>This will prevent steam from forming insdide and causing the rolls to explode.</note-ref> Bake for 15 minutes or until the Tiropitas get a nice golden colour.');
	m.add('Let the Tiropitas stand for 5 minutes and cut each roll into 2 - 3 pieces and serve.');

n = new notes();
	n.phyllo();
	n.add('The filling is creamy yet firm enough because of the semolina. Semolina absorbs extra moisture of the filling so it won’t overwet the filo, making it less crispy.');
	n.add('You can easily add other ingredients into the filling as well if you wish to spice things up. Like chopped fried bacon or sausages, mushrooms or even fresh spinach leaves if you want to keep it on the healthier side.');


