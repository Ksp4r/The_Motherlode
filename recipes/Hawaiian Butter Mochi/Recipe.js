const recipeData = {"title":"Hawaiian Butter Mochi","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Hawaiian Butter Mochi`,`Dessert`,`My Hawaiian Butter Mochi recipe is like a cross between a cake and Japanese mochi without the ice cream - baked to perfection!`);

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '1, ' hr');

 i = new serving('Yield', 24, 'Squares');

i = new info('Derivative', 'Gemma Stafford');

i = new ingredient('');
i.add(450, 'g Mochiko flour<note-ref>, Glutinous / Sweet Rice flour, note 1</note-ref>');
i.add(454, 'g sugar');
i.add(1, ' tsp baking powder');
i.add(4, ' largge eggs<note-ref>, room temperature</note-ref>');
i.add(450, 'ml whole milk');
i.add(400, 'ml coconut milk');
i.add(170, 'g  butter<note-ref>, softened</note-ref>');
i.add(2, ' tsp vanilla extract');

m = new method('');
m.add('Preheat the oven to 180&deg;C. Butter a 23 x 33cm baking pan and line with baking paper.');
m.add('In a large bowl, using an electric mixer or by hand, cream together the sugar and butter. Mix in the wet ingredients, then add the dry ingredients and whisk together to form a smooth batter. <note-ref>Note 2.</note-ref> Pour mix into your prepared pan.');
m.add('Bake for 50-60 minutes or until golden on top. Set aside to cool down completely. Cut into 24 squares with a sharp knife. Store in an airtight container at room temperature for up to 2 days. Serve warm with whipped cream or vanilla ice-cream if desired.');

n = new notes();
n.add('Glutinous / sweet rice flour is Mochi’s signature ingredient, NO substitute to achieve the same result. Glutinous / sweet rice is a different type of grain having no (or negligible amounts of) amylose. Contains just one component of starch, called amylopectin which is responsible for the sticky quality of glutinous rice. While other kinds of normal rice contain both molecules that make up starch: amylopectin and amylose, is less stickier.');
n.add('Unlike wheat flour, glutinous rice flour can’t be over mixed. In fact, undermixing and leaving any chance of a lump of flour is the bigger problem. It’s pretty common to throw all the ingredients of a mochi cake into a high powered blender for mixing.');



