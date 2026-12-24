# le cartelle di lavoro: le foto stanno fuori dal progetto, nel sito vanno solo i webp
import os
QUI=os.path.dirname(os.path.abspath(__file__))
LAVORO=os.environ.get('STUDIO_LAVORO','/tmp/claude-0/s/197548540600/scratchpad/tre')
SITO=os.path.join(QUI,'..','sito')
