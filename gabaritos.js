// Aplicação regular, cadernos azuis 1 e 7. Fonte: Inep (links nos registros).
// Ordem numérica de 1 a 180, com inglês. Para espanhol, trocar somente as
// cinco primeiras de Linguagens. X indica item anulado, fora do denominador.
// 2010: transcrição também consultada em https://www.relatoshumanos.com.br/enem/gabarito/2010
const cadernos = {
  "2010": {
    "respostas": "ABABDACBAEBCCCBEABCCADBBCCDECEEDBEDBAEAEDECDDBACEADCAECABDDACBABEBDEDAEECDBCDBDEEABDACEDDCEADCDCEECCAEDEDDBBACCCEBBEBDAACDBCDEDADDABADACEEBBDACCABDEBBABDCCADAECEDEBDCBBDBBCBDEBEDDE",
    "espanhol": "EDDDA",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2010/dia1_caderno1_azul.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2010/dia2_caderno7_azul.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2010/dia1_caderno1_azul_com_gab.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2010/dia2_caderno7_azul_com_gab.pdf"
    ]
  },
  "2011": {
    "respostas": "EDEBCEAEDBDAACACECDBBCACEDCDCBAEADADBBDDEAABADCEACDBECBCAEBACBEAECEDEDAABDBEDBBDDDCABCBDCAEEDBDEDECDADDCAABBEDACBADECCEABDAEBCDCBABCEAEEEBACBBCEEEECABDEECBCDBACBDEDADCCBCDCCECACCDD",
    "espanhol": "DBDCA",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2011/dia1_caderno1_azul.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2011/dia2_caderno7_azul.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2011/01_AZUL_GABARITO.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2011/07_AZUL_GABARITO.pdf"
    ]
  },
  "2012": {
    "respostas": "EADBAABDCEBDDCEEEECEBCDADCEDAECABEEEAEEECACDABAEBEEDABDDDABCCBAEEACDCDECEACBDACCBEBACEEBEBADDBBAADAAABAAAEBEDEABEDDCEBEEACBCDDBADEDAEADDEBDDEDAADEDEABEAEEEECCCBCABACBDBEDBDBDDECDBC",
    "espanhol": "ADABC",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2012/dia1_caderno1_azul.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2012/dia2_caderno7_azul.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2012/dia1_azul.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2012/dia2_azul.pdf"
    ]
  },
  "2013": {
    "respostas": "EAEBABBBBCCDEABEDBBCDDBDABCAEECCBCBACCCACACCABBEDABEBDABAAABCBCBCACBECDEACECDBDBAADBAEBDBAABCCCADDBDECEDBEEACEBCBCAADDABEDECCECDAEACBBEEBACDCDECAACDDAEEDBCAABBBDCEEBECBACBDADEDCDCB",
    "espanhol": "CCAEB",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2013/dia1_caderno1_azul.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2013/dia2_caderno7_azul.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2013/dia1_azul.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2013/dia2_azul.pdf"
    ]
  },
  "2014": {
    "respostas": "ECBDADADECAABBECBCCEADBABDEECAADECEDCEBDBABCAADBDDADABCDCBDCBEECABAEEDEADDBCBDBEBABEDEACDCACACDBEBCDADDDCBBCBEDBCABDEBDCDACAEBECCBCCDABECBDCDADEAEADBEDBBDAEAECCBCBBCCEDDDCCECAABABD",
    "espanhol": "DAAEC",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2014/CAD_ENEM_2014_DIA_1_01_AZUL.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2014/CAD_ENEM_2014_DIA_2_07_AZUL.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2014/CADERNO_1_AZUL_SABADO.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2014/CADERNO_7_AZUL_DOMINGO.pdf"
    ]
  },
  "2015": {
    "respostas": "AEAEADECEADEDBDACBBCEEECBADCEBCEACBBBDADCCABDDCCDBCAAEBECBAADADBDEDEEBBBCABCCEAAEEDCBDDCEADEAACEBDABBBEDEEBABDCDADBBEBDCDAECCEABDCECECCBADEBCCDACCCACAAECEADCBEDAEAABDEDCBDECDBBBEED",
    "espanhol": "DCBDA",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2015/2015_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2015/2015_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2015/CADERNO_1_AZUL_SABADO.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2015/CADERNO_7_AZUL_DOMINGO.pdf"
    ]
  },
  "2016": {
    "respostas": "BCBCCADCCBEDDBEEADBDCECCBBECAEEDDADCDDACAADBABCADBCEDCCBADBDCADBEBDBEADCCAEACDBEDBCACAEBEECEDEADBABECABDADEADCEDCBEBBCEBAAEBAAECBBCBDABDADCCECBDECADCBACDBCEEABDDAABDBCEADDBECEBAEBC",
    "espanhol": "CCBEB",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2016/2016_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2016/2016_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2016/GAB_ENEM_2016_DIA_1_01_AZUL.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2016/GAB_ENEM_2016_DIA_2_07_AZUL.pdf"
    ]
  },
  "2017": {
    "respostas": "DDCDEBDAEDAABCECDAEBADEDEDBBBDEABBCCABAAEDDCBCDDECADBEABDBEDAECAEBDAEBAEDBDBBAECDAEBCCCCDEDEEBDABCBBEDDCBABCADECEBAADAAECDCBCCDACDEEAAEADBCCECBBDBAEBBDDDABDCCDEDECBEACDAEAABBACEECD",
    "espanhol": "EDBEE",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2017/2017_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2017/2017_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2017/cad_1_gabarito_azul_5112017.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2017/cad_7_gabarito_azul_12112017.pdf"
    ]
  },
  "2018": {
    "respostas": "BBDECCECBABDBEDACDDBBBEADECACEDBEBABCBEAECADACACDDBDDECCEDEEEBCEAEECBBEBEDBEDECBEBDCAABCDEBDDEDBCACEBCCACDCDDAECAADBDBCEEAEAABEBEBBACEDACEADCEBBDADAAEBBDDEDABADBEXCCCDBCAEEACBCDDAB",
    "espanhol": "BBCDB",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2018/2018_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2018/2018_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2018/GAB_ENEM_2018_DIA_1_AZUL.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2018/GAB_ENEM_2018_DIA_2_AZUL.pdf"
    ]
  },
  "2019": {
    "respostas": "BDABEBCBAADDBECDAAECDAECBECBCCDEEAAADDBBCDCEBBACCCBABBADCBCEEEBCACACEEDBCCADBEADBADBBBACDBAAECACDEADCBCDDDBCBDADAEABCEBABEEBCBEECEBDADCEEEADBEBACABCDBABECECACDCBDCCEDCDABEDECDDDBAA",
    "espanhol": "ABCAD",
    "provas": [
      "https://download.inep.gov.br/educacao_basica/enem/provas/2019/caderno_de_questoes_1_dia_caderno_1_azul_aplicacao_regular.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/provas/2019/caderno_de_questoes_2_dia_caderno_7_azul_aplicacao_regular.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2019/gabarito_1_dia_caderno_1_azul_aplicacao_regular.pdf",
      "https://download.inep.gov.br/educacao_basica/enem/gabaritos/2019/gabarito_2_dia_caderno_7_azul_aplicacao_regular.pdf"
    ]
  },
  "2020": {
    "respostas": "AAEDCCEAACBAEBBEDACDBAADADDEBBEBAAADEACAAADBBDABCBDDDAEDBECECBBEDEBDEECBCCCBACDCCADEBDECDDDDBACBDDDECDAEDCCCEDBDDCBDDCAAECEDDACCBAEDCDXDABCCAEDBBCCCABCACCBDXCCCBEEEDBBACCDACBAEBAEC",
    "espanhol": "ACEEE",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2020_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2020_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2020_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2020_GB_impresso_D2_CD7.pdf"
    ]
  },
  "2021": {
    "respostas": "CAABBBDCDEADCEDBEDDDABBBBDEBCEADABDBACACDCDDCBADCBADBCEDDEBBADBCABEECCAEABEBAAECBBABAAEEBBEDECABEDABCBEBACCDCBBEEBBCBDAAECDCBDCDBBBADCDEEXEBABDDCECCBCCECDCAEBADEABBDBDEDCEDCCADDCAB",
    "espanhol": "CAEAA",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2021_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2021_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2021_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2021_GB_impresso_D2_CD7.pdf"
    ]
  },
  "2022": {
    "respostas": "DCBDEEAAACABBDBEBACCBEEECCBBDCAAADCCABEDBDECEDEABEEDAEBAAECBECBABCDDAAADBCEDAEACDBBCDCBECAADBADABEABCEEEACCBDDADDCBBCCAEBAEBEBEACCCDDDEECDABEBDCEECDBDCCCCBCXCBAACDBAAACEBABDDEDAEBE",
    "espanhol": "EDCAA",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2022_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2022_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2022_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2022_GB_impresso_D2_CD7.pdf"
    ]
  },
  "2023": {
    "respostas": "BBDABDACEEDCCDBADBDEDCCEBCACEACAACAACACBBEAAECDAEECABAACEAADECBDAABCDCABADCDEABAABCDDEBADBDBEABDABDCACDBECDDDBCAAABBACCCADEBECCCEDAEEEDBCCDEEABCBEDCEABBEBDABDDADDAXECAADDCCBEBEABCC",
    "espanhol": "AAEBA",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2023_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2023_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2023_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2023_GB_impresso_D2_CD7.pdf"
    ]
  },
  "2024": {
    "respostas": "CAAAEECBECEDDCBDEDDCECBDCBCEADBBDBDDCBEDADEEBCECEBEBCDBADDEBBABCDCAECEDADBAEABEADCEDADACBCBCEAACDEDCAAEDDDEBBDDBECCAEDBBAAACCAEEXCBBCEDABBABBADDDBBCECEADCEBCCCDBADCBEDAECADACDBCECE",
    "espanhol": "CDDDA",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2024_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2024_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2024_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2024_GB_impresso_D2_CD7.pdf"
    ]
  },
  "2025": {
    "respostas": "DDDEAECDCEBCECAECAEBCBCBEBABABDEBCEDABCABADDCEDECADCEEDCADBDEBBACDDECBADABBCABACEEDDBCBCEADDCDCBDDCDAEAAEAECEEBDBBCCDCBBBDXBBDCEAEEXABACBECECCADDBECBDDDACBECCDEABBADEDEABEAAXCCBEAD",
    "espanhol": "BADDC",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2025_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2025_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2025_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2025_GB_impresso_D2_CD7.pdf"
    ]
  },
  "2026": {
    "respostas": "BAEDCDBCABDBDABEEDBEABCDCECCEAAAADCBABABCDEDECCCDEBEDDDEAECBAADCABBAEABCDEDBEDABDEECBEACAECCCBCCDECECEBDEACCDAEDECBADDDCBBDCEBAABCEAAAEAEECCDECBEDABAABDCEDDBDXCACCDCDDABDAEEACBBBBE",
    "espanhol": "AACBD",
    "provas": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2026_PV_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2026_PV_impresso_D2_CD7.pdf"
    ],
    "gabaritos": [
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2026_GB_impresso_D1_CD1.pdf",
      "https://download.inep.gov.br/enem/provas_e_gabaritos/2026_GB_impresso_D2_CD7.pdf"
    ]
  }
};

