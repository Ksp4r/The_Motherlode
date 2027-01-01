const recipeData = {"title":"Cheesy Zucchini & Bacon Slice","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Cheesy Zucchini & Bacon Slice`,`Side`,`A summer squash, zucchini is so versatile. One of its best partners is cheese, so team it with vintage cheddar in this tasty slice that’s perfect for lunch boxes.`);

i = new info('Prep Time', '10 min+ cooling');

i = new info('Cook Time', '40 min');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative', 'Gemma Luongo');

{let i = new ingredient('');
	i.add('Olive oil<note-ref>, to grease</note-ref>');
	i.add(1, ' rasher bacon<note-ref>, rind removed, finely chopped</note-ref>');
	i.add(500, 'g zucchini<note-ref>, coarsley grated</note-ref>');
	i.add(5, ' eggs<note-ref>, lightly whisked</note-ref>');
	i.add(80, 'g vintage cheddar<note-ref>, coarsly grated</note-ref>');
	i.add(2, ' tbsp extra virgin olive oil');
	i.add(150, 'g self-raising flour');

}

m = new method('');
m.add('Preheat oven to 180&deg;C. Brush a 26 x 16cm slab pan with oil. Line the base and 2 long sides with baking paper, allowing sides to overhang.');
m.add('Cook bacon in a non-stick frying pan over medium high heat, stirring, for 2-3 minutes. Transfer to a large bowl. Cook the zucchini, stirring, for 5 minutes or until tender.Transfer to the bowl. Set aside to cool.');
m.add('Add the egg, cheddar and oil to the zucchini mixture. Sif in the flour and season with salt and pepper. Mix until well combined.');
m.add('Pour into the prepared pan and bake for 30 minutes or until set and golden.');

n = new notes();
n.add('Buy glossy zucchini that’s heavy for its size. Store in a plastic bag in the crisper for up to 3 days.');
n.add('Zucchini goes well with italian flavours such as pasta, ricotta or basil. Try adding grated zucchini to a basic chocolate cake mixture with walnuts.');
n.add('A source of vitamin C, it’s also a good source of folate and fibre.');

n = new nutrition();
n.energy = '915kJ';
n.protein.v = '10g';
n.fat.v = '13g';
n.sfat.v = '4.5g';
n.carbs.v = '14g';
n.fibre.v = '1.5g';
  



