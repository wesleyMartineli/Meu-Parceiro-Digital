import React from "react";
import { Document, Page, Text, View, StyleSheet, Font, Image } from "@react-pdf/renderer";
import { PropostaData } from "./CapaProposta";

// Registrando a fonte Montserrat
Font.register({
  family: 'Montserrat',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Hw5aX8.ttf', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCuM73w5aX8.ttf', fontWeight: 500 },
    { src: 'https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCu173w5aX8.ttf', fontWeight: 600 },
    { src: 'https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCu173w5aX8.ttf', fontWeight: 700 }, // using 600 as fallback
  ]
});

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    fontFamily: "Montserrat",
  },
  // Capa Styles
  capaBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#00441F',
  },
  capaContainer: {
    padding: 40,
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  capaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capaLogoBox: {
    backgroundColor: '#00CF7B',
    padding: 10,
    borderRadius: 8,
  },
  capaLogoText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  capaTitleContainer: {
    borderLeftWidth: 4,
    borderLeftColor: '#00CF7B',
    paddingLeft: 20,
    marginBottom: 40,
  },
  capaTitle: {
    fontSize: 48,
    color: '#ffffff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  capaSubtitle: {
    fontSize: 16,
    color: '#d9dadc',
    marginTop: 10,
  },
  capaGlassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  capaLabel: {
    fontSize: 10,
    color: '#d9dadc',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  capaValue: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  
  // Quem Somos Styles
  section: {
    padding: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  pageNumber: {
    backgroundColor: '#FFF0E6',
    color: '#00CF7B',
    padding: '4 12',
    borderRadius: 20,
    fontSize: 10,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00441F',
    marginBottom: 10,
  },
  sectionTitleHighlight: {
    color: '#00CF7B',
  },
  textBody: {
    fontSize: 10,
    color: '#585f6c',
    lineHeight: 1.5,
    marginBottom: 10,
    textAlign: 'left',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginTop: 20,
  },
  adminCard: {
    backgroundColor: '#E0E5CF',
    borderRadius: 8,
    padding: 15,
    width: '23%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e7e8ea',
  },
  adminCardText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#00441F',
  },
  diferencialCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    width: '48%',
    borderWidth: 1,
    borderColor: '#e7e8ea',
    marginBottom: 15,
  },
  diferencialTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#00441F',
    marginBottom: 8,
  },
});

export interface PropostaPDFDocumentProps {
  data: PropostaData;
}

  // Helper formats
  const formatCurrency = (value: number | undefined) => {
    if (value === undefined) return "R$ 0,00";
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
  };

  // Como Funciona Styles
  const page3Styles = StyleSheet.create({
    timelineRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, marginBottom: 30 },
    timelineStep: { width: '22%' },
    stepIconBox: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#00CF7B', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
    stepTitle: { fontSize: 11, fontWeight: 'bold', color: '#00441F', marginBottom: 5 },
    stepDesc: { fontSize: 9, color: '#585f6c', lineHeight: 1.4 },
    cardsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
    bigCard: { width: '48%', borderWidth: 1, borderColor: '#e7e8ea', borderRadius: 8, padding: 20 },
    bigCardHighlight: { width: '48%', borderWidth: 1, borderColor: '#00CF7B', backgroundColor: '#FFF0E6', borderRadius: 8, padding: 20 },
    bigCardTitle: { fontSize: 14, fontWeight: 'bold', color: '#00441F', marginBottom: 10 },
  });

  // Resumo Styles
  const page4Styles = StyleSheet.create({
    grid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
    colMain: { width: '63%' },
    colSide: { width: '34%' },
    card: { borderWidth: 1, borderColor: '#e7e8ea', borderRadius: 8, padding: 15, marginBottom: 15, backgroundColor: '#ffffff' },
    cardDark: { backgroundColor: '#00441F', borderRadius: 8, padding: 15 },
    rowValue: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    label: { fontSize: 8, color: '#585f6c', textTransform: 'uppercase' },
    value: { textAlign: 'right', fontSize: 10, fontWeight: 'bold', color: '#00441F' },
    valueLaranja: { textAlign: 'right', fontSize: 10, fontWeight: 'bold', color: '#00CF7B' },
    totalLabel: { fontSize: 10, color: '#d9dadc', textTransform: 'uppercase' },
    totalValue: { fontSize: 22, fontWeight: 'bold', color: '#ffffff', marginTop: 5 },
  });

export const PropostaPDFDocument = ({ data }: PropostaPDFDocumentProps) => {
  const formatCurrency = (value: number | undefined) => {
    if (value === undefined) return "R$ 0,00";
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 121, 0';
  };
  const cPrimaria = data.corPrimaria || '#00CF7B';
  const cSecundaria = `rgba(${hexToRgb(cPrimaria)}, 0.08)`;

  const qtdCotas = data.quantidadeCotas || 1;
  const temMultiplasCotas = qtdCotas >= 2;
  const creditoPorCota = data.creditoPorCota ?? (qtdCotas > 1 ? (data.creditoBruto || 0) / qtdCotas : (data.creditoBruto || 0));
  const creditoLiquidoPorCota = data.creditoLiquidoPorCota ?? (qtdCotas > 1 ? (data.creditoLiquido || 0) / qtdCotas : (data.creditoLiquido || 0));
  const parcelaInicialPorCota = data.parcelaInicialPorCota ?? (qtdCotas > 1 ? (data.parcelaInicial || 0) / qtdCotas : (data.parcelaInicial || 0));
  const temDescontoPrimeira = (data.descontoPrimeiraParcela || 0) > 0 && data.parcelaAposPrimeira !== undefined;
  const parcelaAposPrimeiraPorCota = data.parcelaAposPrimeiraPorCota ?? (data.parcelaAposPrimeira !== undefined && qtdCotas > 1 ? data.parcelaAposPrimeira / qtdCotas : data.parcelaAposPrimeira);
  const temRateio = (data.rateioMeses || 0) > 0 && data.parcelaPosRateio !== undefined;
  const parcelaPosRateioPorCota = data.parcelaPosRateioPorCota ?? (data.parcelaPosRateio !== undefined && qtdCotas > 1 ? data.parcelaPosRateio / qtdCotas : data.parcelaPosRateio);
  const getModalidadeLabel = (mod?: string) => {
    switch (mod) {
      case 'linear': return 'Linear / Integral (100%)';
      case 'linear_70': return 'Linear / Reduzida 70%';
      case 'reducao_50': return 'Redução 50% (Parcela Reduzida)';
      case 'degrau': return 'Degrau / Integral (100%)';
      case 'degrau_70': return 'Degrau / Reduzida 70%';
      case 'degrau_50': return 'Degrau / Reduzida 50%';
      case 'pontual': return 'Pontual (40%)';
      case 'reduzida': return 'Parcela Reduzida';
      case 'multi_cotas': return 'Multi-Cotas';
      default: return mod || 'Integral (100%)';
    }
  };
  const planoContratadoLabel = data.modalidadeLabel || getModalidadeLabel(data.modalidade);
  const seguroPct = Number(data.seguro || 0);
  const comSeguro = seguroPct > 0;
  const isSorteio = data.tipoContemplacao === 'sorteio';
  const isLanceFixo = data.tipoContemplacao === 'lance_fixo';
  const lanceFixoPct = data.lanceFixoPercentual || 30;
  const parcelasLanceFixoPdf = data.parcelasLanceFixo ?? Math.ceil(((data.prazo || 0) * lanceFixoPct) / 100);
  const meioPrazoPdf = Math.ceil((data.prazo || 0) / 2);
  const prazoAVencerPdf = data.prazoAVencer || Math.max((data.prazo || 0) - (data.parcelasFuro || 0), 1);
  const parcelaFinalNormalPorCota = data.parcelaFinalNormalPorCota ?? (data.parcelaFinalNormal !== undefined && qtdCotas > 1 ? data.parcelaFinalNormal / qtdCotas : data.parcelaFinalNormal);
  const parcelaPosInicialPorCota = data.parcelaPosContemplacaoInicialPorCota ?? (data.parcelaPosContemplacaoInicial && qtdCotas > 1 ? data.parcelaPosContemplacaoInicial / qtdCotas : data.parcelaPosContemplacaoInicial);
  const parcelaPosFinalPorCota = data.parcelaPosContemplacaoPorCota ?? (qtdCotas > 1 ? ((data.parcelaPosContemplacao || data.parcelaFinal || 0) / qtdCotas) : (data.parcelaPosContemplacao || data.parcelaFinal || 0));
  const lanceOfertadoPorCota = data.lanceOfertadoPorCota ?? (qtdCotas > 1 ? (data.lanceOfertado || 0) / qtdCotas : (data.lanceOfertado || 0));
  const totalFinalPorCota = data.totalFinalPorCota ?? (qtdCotas > 1 ? (data.totalFinal || 0) / qtdCotas : (data.totalFinal || 0));

  const basePath = typeof window !== 'undefined' ? window.location.origin : '';
  
  const getSegmentName = () => {
    if (!data.capaBgUrl) return 'Segmento';
    let name = data.capaBgUrl.split('/').pop() || '';
    name = name.replace('Capa Consorcio ', '').replace('Proposta ', '').replace('.png', '').replace('%20', ' ');
    return name;
  };

  return (
  <Document>
    {/* PAGE 1: CAPA */}
    <Page size="A4" style={styles.page}>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}>
        {data.capaBgUrl ? (
          <Image src={data.capaBgUrl} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'fill' }} />
        ) : (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#00441F' }} />
        )}
      </View>

      {/* OVERLAYS ABSOLUTOS DA CAPA */}
      
      {/* (O topo agora fica totalmente livre, pois a Representação desceu para o rodapé) */}

      {/* 2. Segmento */}
      <View style={{ position: 'absolute', bottom: 30, left: 25, width: 120, alignItems: 'center' }}>
        <Text style={{ color: '#e0e0e0', fontSize: 9, marginBottom: 4 }}>Segmento</Text>
        <Text style={{ color: '#ffffff', fontSize: 11, fontWeight: 'bold' }}>{getSegmentName().toUpperCase()}</Text>
      </View>

      {/* 3. Administradora Referência */}
      <View style={{ position: 'absolute', bottom: 30, left: 0, right: 0, alignItems: 'center' }}>
        <Text style={{ color: '#e0e0e0', fontSize: 9, marginBottom: 4 }}>Administrado por</Text>
        <Text style={{ color: '#ffffff', fontSize: 11, fontWeight: 'bold' }}>{data.adminNome.toUpperCase()}</Text>
      </View>

      {/* 4. Data Emissão */}
      <View style={{ position: 'absolute', bottom: 30, right: 38, width: 120, alignItems: 'center' }}>
        <Text style={{ color: '#e0e0e0', fontSize: 9, marginBottom: 4 }}>Data Emissão</Text>
        <Text style={{ color: '#ffffff', fontSize: 11, fontWeight: 'bold' }}>{data.data}</Text>
      </View>

      {/* 5. Representação (Removido a pedido) */}
    </Page>

    {/* PAGE 2: QUEM SOMOS */}
    <Page size="A4" style={styles.page}>
      <View style={[styles.section, { paddingTop: 30, paddingBottom: 20 }]}>
        <View style={[styles.headerRow, { marginBottom: 20 }]}>
          <Text style={{ fontSize: 10, color: '#99a0af', textTransform: 'uppercase' }}>Quem Somos</Text>
          <Text style={[styles.pageNumber, { backgroundColor: cSecundaria, color: cPrimaria }]}>PÁGINA 2 DE 6</Text>
        </View>

        <View style={{ marginBottom: 15 }}>
          <View>
            <Text style={styles.sectionTitle}>Ser o parceiro{"\n"}<Text style={[styles.sectionTitleHighlight, { color: cPrimaria }]}>do próximo passo.</Text></Text>
            <Text style={styles.textBody}>Há mais de 55 anos, a Rodobens atua no mercado de consórcios com tradição e pioneirismo, ajudando pessoas e empresas a transformarem planejamento em conquistas.</Text>
            <Text style={styles.textBody}>Com uma estrutura sólida, atuação nacional e um amplo portfólio de soluções, a Rodobens oferece caminhos para quem deseja adquirir, construir, investir ou realizar novos projetos de forma planejada.</Text>
          </View>
        </View>

        <View style={{ marginTop: 15 }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 5 }}>Cota Administrada Por</Text>
          <View style={[styles.gridContainer, { marginTop: 10 }]}>
            <View style={[styles.adminCard, { backgroundColor: '#00441F' }]}><Text style={[styles.adminCardText, { color: '#ffffff' }]}>RODOBENS</Text></View>
          </View>
        </View>

        <View style={{ marginTop: 15 }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>A força de quem entende de consórcio</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <View style={[styles.diferencialCard, { padding: 15, marginBottom: 10, backgroundColor: '#e9ebe4' }]}>
              <Text style={styles.diferencialTitle}>+ de 55 anos de experiência</Text>
              <Text style={styles.textBody}>Tradição e pioneirismo na administração de consórcios no Brasil.</Text>
            </View>
            <View style={[styles.diferencialCard, { padding: 15, marginBottom: 10, backgroundColor: '#e9ebe4' }]}>
              <Text style={styles.diferencialTitle}>+ de 510 mil bens entregues</Text>
              <Text style={styles.textBody}>Uma história construída ao lado de milhares de clientes e projetos realizados.</Text>
            </View>
            <View style={[styles.diferencialCard, { padding: 15, marginBottom: 10, backgroundColor: '#e9ebe4' }]}>
              <Text style={styles.diferencialTitle}>+ de R$ 14 bilhões administrados</Text>
              <Text style={styles.textBody}>Escala, experiência e estrutura para apoiar diferentes objetivos e momentos de vida.</Text>
            </View>
            <View style={[styles.diferencialCard, { padding: 15, marginBottom: 10, backgroundColor: '#e9ebe4' }]}>
              <Text style={styles.diferencialTitle}>Amplo portfólio de produtos</Text>
              <Text style={styles.textBody}>Soluções para automóveis, imóveis, motos, serviços e outros projetos.</Text>
            </View>
          </View>
        </View>
        
        {/* Slogan */}
        <View style={{ marginTop: 'auto', paddingTop: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: cPrimaria }}>Rodobens. Ser o parceiro do próximo passo.</Text>
        </View>
      </View>
    </Page>
    {/* PAGE 3: RESUMO DA OPERAÇÃO */}
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={{ fontSize: 10, color: '#99a0af', textTransform: 'uppercase' }}>Proposta Financeira</Text>
          <Text style={[styles.pageNumber, { backgroundColor: cSecundaria, color: cPrimaria }]}>PÁGINA 3 DE 6</Text>
        </View>

        <Text style={styles.sectionTitle}>Informações da Operação</Text>

        <View style={[page3Styles.bigCardHighlight, { width: '100%', borderColor: cPrimaria, backgroundColor: cSecundaria }]}>
          <Text style={page3Styles.bigCardTitle}>Visão Geral da Simulação</Text>
          <Text style={styles.textBody}>Detalhamento dos valores e condições para aquisição planejada.</Text>
        </View>

        <View style={page4Styles.grid}>
          <View style={page4Styles.colMain}>
            <View style={{ ...page4Styles.card, width: '100%' }}>
              <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 15 }}>PLANEJAMENTO COTA</Text>
              
              <View style={page4Styles.rowValue}>
                <Text style={page4Styles.label}>Plano Contratado</Text>
                <Text style={{ ...page4Styles.value, color: cPrimaria }}>{planoContratadoLabel}</Text>
              </View>

              <View style={page4Styles.rowValue}>
                <Text style={page4Styles.label}>Quantidade de Cotas</Text>
                <Text style={page4Styles.value}>{qtdCotas} {qtdCotas === 1 ? 'cota' : 'cotas'}</Text>
              </View>
              {temMultiplasCotas ? (
                <>
                  <View style={page4Styles.rowValue}>
                    <Text style={page4Styles.label}>Valor por Cota</Text>
                    <Text style={page4Styles.value}>{formatCurrency(creditoPorCota)}</Text>
                  </View>
                  <View style={page4Styles.rowValue}>
                    <Text style={[page4Styles.label, { fontWeight: 'bold', color: '#00441F' }]}>Total da Operação</Text>
                    <Text style={[page4Styles.value, { color: cPrimaria }]}>{formatCurrency(data.creditoBruto)}</Text>
                  </View>
                </>
              ) : (
                <View style={page4Styles.rowValue}>
                  <Text style={page4Styles.label}>Crédito Bruto</Text>
                  <Text style={page4Styles.value}>{formatCurrency(data.creditoBruto)}</Text>
                </View>
              )}
              <View style={page4Styles.rowValue}>
                <Text style={page4Styles.label}>Lance Embutido</Text>
                <Text style={page4Styles.value}>{formatCurrency(data.lanceEmbutido)}</Text>
              </View>
              <View style={page4Styles.rowValue}>
                <Text style={page4Styles.label}>Recursos Próprios</Text>
                <Text style={page4Styles.value}>{formatCurrency(data.recursosProprios)}</Text>
              </View>
              <View style={page4Styles.rowValue}>
                <Text style={page4Styles.label}>
                  {isSorteio ? (data.lanceOfertado && data.lanceOfertado > 0 ? 'Pagamento no Sorteio (Furo)' : 'Lance Ofertado') : (isLanceFixo ? `Lance Fixo ${lanceFixoPct}% (${parcelasLanceFixoPdf}x)` : 'Lance Ofertado Total')}
                </Text>
                <Text style={page4Styles.value}>{formatCurrency(data.lanceOfertado)}</Text>
              </View>
              <View style={page4Styles.rowValue}>
                <Text style={page4Styles.label}>Seguro Prestamista</Text>
                <Text style={[page4Styles.value, { color: comSeguro ? '#15803D' : '#585f6c' }]}>
                  {comSeguro ? `Com Seguro (${seguroPct}%)` : 'Sem Seguro (0%)'}
                </Text>
              </View>
              {data.parcelasFuro !== undefined && data.parcelasFuro > 0 ? (
                <View style={page4Styles.rowValue}>
                  <Text style={[page4Styles.label, { color: data.diluirFuro ? '#00CF7B' : '#b91c1c', fontWeight: 'bold' }]}>
                    Parcelas Furo
                  </Text>
                  <Text style={[page4Styles.value, { color: data.diluirFuro ? '#00CF7B' : '#b91c1c', fontWeight: 'bold' }]}>
                    {data.parcelasFuro}x ({data.diluirFuro ? 'Diluído nas parcelas a vencer' : 'Furo na contemplação, lance ou sorteio'})
                  </Text>
                </View>
              ) : null}
            </View>

            {data.adminNome?.toLowerCase().includes("porto bank") ? (
              <>
                <View style={{ ...page4Styles.card, width: '100%', paddingVertical: 15 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: cPrimaria, marginBottom: 5 }}>CRÉDITO LÍQUIDO</Text>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: cPrimaria }}>{formatCurrency(data.creditoLiquido)}</Text>
                </View>

                <View style={{ ...page4Styles.card, width: '100%', paddingVertical: 15, flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={{ width: '48%' }}>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>PARCELA INICIAL (C/ ADESÃO)</Text>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#00441F', marginBottom: 2 }}>{formatCurrency(data.parcelaInicial)}</Text>
                    <Text style={{ fontSize: 8, color: '#585f6c' }}>Pós-Contemplação {formatCurrency(data.parcelaPosContemplacao)}</Text>
                  </View>
                  <View style={{ width: '48%' }}>
                    {data.parcelaPosAdesao ? (
                      <>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>PARCELA APÓS {data.prazoTaxaAdesao || 0}X DA ADESÃO</Text>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#00441F', marginBottom: 2 }}>{formatCurrency(data.parcelaPosAdesao)}</Text>
                      </>
                    ) : (
                      <>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>PARCELA NORMAL (SEM ADESÃO)</Text>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#00441F', marginBottom: 2 }}>{formatCurrency(data.parcelaInicial)}</Text>
                      </>
                    )}
                  </View>
                </View>

                <View style={{ ...page4Styles.card, width: '100%' }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 15 }}>DADOS TÉCNICOS</Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ width: '31%' }}>
                      <Text style={page4Styles.label}>Taxa Adm. Total</Text>
                      {data.temDescontoCampanha ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={{ fontSize: 10, textDecoration: 'line-through', color: '#888', marginRight: 4 }}>{data.taxaAdmin}%</Text>
                          <Text style={[page4Styles.value, { textAlign: 'left', color: '#00CF7B' }]}>{data.taxaAdmReal?.toFixed(2)}%</Text>
                        </View>
                      ) : (
                        <Text style={[page4Styles.value, { textAlign: 'left' }]}>{data.taxaAdmin}%</Text>
                      )}
                    </View>
                    <View style={{ width: '31%' }}>
                      <Text style={page4Styles.label}>Taxa Mensal</Text>
                      {data.temDescontoCampanha && data.taxaAdmReal && data.prazo ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={{ fontSize: 10, textDecoration: 'line-through', color: '#888', marginRight: 4 }}>{(data.taxaAdmin! / data.prazo).toFixed(2)}%</Text>
                          <Text style={[page4Styles.valueLaranja, { color: '#00CF7B', textAlign: 'left' }]}>{(data.taxaAdmReal / data.prazo).toFixed(2)}% A.M.</Text>
                        </View>
                      ) : (
                        <Text style={[page4Styles.valueLaranja, { color: cPrimaria, width: '100%', textAlign: 'left' }]}>{data.taxaAdmin && data.prazo ? (data.taxaAdmin / data.prazo).toFixed(2) : '0,00'}% A.M.</Text>
                      )}
                    </View>
                    <View style={{ width: '31%' }}>
                      <Text style={page4Styles.label}>Prazo</Text>
                      <Text style={[page4Styles.value, { textAlign: 'left' }]}>{data.prazo} meses</Text>
                    </View>
                  </View>
                  <View style={{ marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#e7e8ea', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={page4Styles.label}>Seguro Prestamista</Text>
                    <Text style={{ fontSize: 9.5, fontWeight: 'bold', color: comSeguro ? '#15803D' : '#585f6c' }}>
                      {comSeguro ? `Com Seguro Prestamista (${seguroPct}%)` : 'Sem Seguro Prestamista (0%)'}
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={{ ...page4Styles.card, width: '48%', paddingVertical: 15 }}>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', color: cPrimaria, marginBottom: 5 }}>CRÉDITO LÍQUIDO</Text>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: cPrimaria }}>{formatCurrency(data.creditoLiquido)}</Text>
                    {temMultiplasCotas && (
                      <Text style={{ fontSize: 7.5, color: '#585f6c', marginTop: 2 }}>
                        {formatCurrency(creditoLiquidoPorCota)} por cota
                      </Text>
                    )}
                  </View>

                  <View style={{ ...page4Styles.card, width: '48%', paddingVertical: 15 }}>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>
                      {temRateio
                        ? (temDescontoPrimeira ? `1ª PARCELA (-${data.descontoPrimeiraParcela}%)` : `1ª À ${data.rateioMeses}ª PARCELA (RATEIO 50%)`)
                        : (temDescontoPrimeira
                            ? `1ª PARCELA (C/ ${data.descontoPrimeiraParcela}% DESC.)`
                            : (data.parcelaFinalNormal !== undefined && prazoAVencerPdf > meioPrazoPdf
                                ? `PARCELA INICIAL (1ª À ${meioPrazoPdf}ª)`
                                : 'PARCELA INICIAL'))}
                    </Text>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#00441F', marginBottom: 2 }}>{formatCurrency(data.parcelaInicial)}</Text>
                    {temMultiplasCotas && (
                      <Text style={{ fontSize: 7.5, color: '#00441F', marginBottom: 2 }}>
                        {formatCurrency(parcelaInicialPorCota)} por cota
                      </Text>
                    )}
                    {temDescontoPrimeira && (
                      <Text style={{ fontSize: 7.5, color: '#00441F', marginBottom: 2 }}>
                        {temRateio ? `2ª à ${data.rateioMeses}ª (Rateio 50%): ` : 'A partir da 2ª parcela: '}
                        <Text style={{ fontWeight: 'bold' }}>{formatCurrency(data.parcelaAposPrimeira)}</Text>
                        {temMultiplasCotas && parcelaAposPrimeiraPorCota !== undefined ? ` (${formatCurrency(parcelaAposPrimeiraPorCota)}/cota)` : ''}
                      </Text>
                    )}
                    {temRateio && (
                      <Text style={{ fontSize: 7.5, color: '#00441F', marginBottom: 2 }}>
                        {(data.rateioMeses || 0) + 1}ª em diante (Pós-Rateio): <Text style={{ fontWeight: 'bold' }}>~{formatCurrency(data.parcelaPosRateio)}</Text>
                        {temMultiplasCotas && parcelaPosRateioPorCota !== undefined ? ` (${formatCurrency(parcelaPosRateioPorCota)}/cota)` : ''}
                      </Text>
                    )}
                    {data.parcelaFinalNormal !== undefined && prazoAVencerPdf > meioPrazoPdf && (
                      <Text style={{ fontSize: 7, color: '#6b7280', marginBottom: 2 }}>
                        Sem contemplar ({meioPrazoPdf + 1}ª à {prazoAVencerPdf}ª): <Text style={{ fontWeight: 'bold', color: '#4b5563' }}>{formatCurrency(data.parcelaFinalNormal)}</Text>
                        {temMultiplasCotas && parcelaFinalNormalPorCota !== undefined ? ` (${formatCurrency(parcelaFinalNormalPorCota)}/cota)` : ''}
                      </Text>
                    )}
                    {data.parcelaPosContemplacaoInicial ? (
                      <View style={{ marginTop: 2 }}>
                        <Text style={{ fontSize: 7, color: '#585f6c' }}>
                          Pós (até {Math.min(Math.ceil((data.prazo || 0) / 2), data.prazoEfetivo || data.prazo || 0)}x): <Text style={{ fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.parcelaPosContemplacaoInicial)}</Text>
                        </Text>
                        <Text style={{ fontSize: 7, color: '#585f6c', marginTop: 1 }}>
                          Pós ({Math.ceil((data.prazo || 0) / 2) + 1} a {data.prazoEfetivo || data.prazo}x): <Text style={{ fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.parcelaPosContemplacao || data.parcelaFinal)}</Text>
                        </Text>
                      </View>
                    ) : (
                      <Text style={{ fontSize: 8, color: '#585f6c' }}>Pós-Contemplação {formatCurrency(data.parcelaPosContemplacao || data.parcelaFinal)}</Text>
                    )}
                  </View>
                </View>

                <View style={{ ...page4Styles.card, width: '100%' }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 15 }}>DADOS TÉCNICOS</Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ width: '31%' }}>
                      <Text style={page4Styles.label}>Taxa Adm. Total</Text>
                      {data.temDescontoCampanha ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={{ fontSize: 10, textDecoration: 'line-through', color: '#888', marginRight: 4 }}>{data.taxaAdmin}%</Text>
                          <Text style={[page4Styles.value, { textAlign: 'left', color: '#00CF7B' }]}>{data.taxaAdmReal?.toFixed(2)}%</Text>
                        </View>
                      ) : (
                        <Text style={[page4Styles.value, { textAlign: 'left' }]}>{data.taxaAdmin}%</Text>
                      )}
                    </View>
                    <View style={{ width: '31%' }}>
                      <Text style={page4Styles.label}>Taxa Mensal</Text>
                      {data.temDescontoCampanha && data.taxaAdmReal && data.prazo ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={{ fontSize: 10, textDecoration: 'line-through', color: '#888', marginRight: 4 }}>{(data.taxaAdmin! / data.prazo).toFixed(2)}%</Text>
                          <Text style={[page4Styles.valueLaranja, { color: '#00CF7B', textAlign: 'left' }]}>{(data.taxaAdmReal / data.prazo).toFixed(2)}% A.M.</Text>
                        </View>
                      ) : (
                        <Text style={[page4Styles.valueLaranja, { color: cPrimaria, width: '100%', textAlign: 'left' }]}>{data.taxaAdmin && data.prazo ? (data.taxaAdmin / data.prazo).toFixed(2) : '0,00'}% A.M.</Text>
                      )}
                    </View>
                    <View style={{ width: '31%' }}>
                      <Text style={page4Styles.label}>Prazo</Text>
                      <Text style={[page4Styles.value, { textAlign: 'left' }]}>{data.prazo} meses</Text>
                    </View>
                  </View>
                  <View style={{ marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#e7e8ea', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={page4Styles.label}>Seguro Prestamista</Text>
                    <Text style={{ fontSize: 9.5, fontWeight: 'bold', color: comSeguro ? '#15803D' : '#585f6c' }}>
                      {comSeguro ? `Com Seguro Prestamista (${seguroPct}%)` : 'Sem Seguro Prestamista (0%)'}
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>

          <View style={page4Styles.colSide}>
            <View style={page4Styles.card}>
              <Text style={page4Styles.label}>Dados do Grupo</Text>
              <View style={{ backgroundColor: '#f2f4f6', padding: 8, borderRadius: 5, marginTop: 8 }}>
                <Text style={{ fontSize: 7.5, color: '#585f6c', textTransform: 'uppercase' }}>Prazo Máximo do Grupo</Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold' }}>{(data.prazoMaxGrupo || data.prazo)} meses</Text>
              </View>
              {data.prazoMaxGrupo && data.prazoMaxGrupo !== data.prazo ? (
                <View style={{ backgroundColor: '#f2f4f6', padding: 8, borderRadius: 5, marginTop: 5 }}>
                  <Text style={{ fontSize: 7.5, color: '#585f6c', textTransform: 'uppercase' }}>Prazo da Cota</Text>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#00441F' }}>{data.prazo} meses</Text>
                </View>
              ) : null}
              {data.parcelasFuro !== undefined && data.parcelasFuro > 0 ? (
                <View style={{ backgroundColor: data.diluirFuro ? '#F0FDF4' : '#FFF5F5', borderWidth: 1, borderColor: data.diluirFuro ? '#BBF7D0' : '#FEB2B2', padding: 8, borderRadius: 5, marginTop: 5 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontSize: 7.5, color: data.diluirFuro ? '#166534' : '#C53030', textTransform: 'uppercase', fontWeight: 'bold' }}>
                      Parcelas Furo
                    </Text>
                    <Text style={{ fontSize: 12, fontWeight: 'bold', color: data.diluirFuro ? '#15803D' : '#9B2C2C' }}>{data.parcelasFuro}x</Text>
                  </View>
                  <Text style={{ fontSize: 7, color: data.diluirFuro ? '#166534' : '#742A2A', marginTop: 2 }}>
                    {data.diluirFuro ? 'Diluído nas parcelas a vencer' : 'Furo na contemplação, lance ou sorteio'}
                  </Text>
                </View>
              ) : (
                data.isRodobens ? (
                  <View style={{ backgroundColor: '#f2f4f6', padding: 6, borderRadius: 5, marginTop: 5 }}>
                    <Text style={{ fontSize: 7.5, color: '#585f6c', textTransform: 'uppercase' }}>Parcelas Furo</Text>
                    <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#00441F' }}>0 (Sem furo)</Text>
                  </View>
                ) : null
              )}
            </View>

            {!isSorteio && (
              <View style={[page4Styles.card, { backgroundColor: cSecundaria, borderColor: cPrimaria, marginBottom: 0 }]}>
                <Text style={[page4Styles.label, { color: cPrimaria }]}>Estimativa de Contemplação</Text>
                <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#00441F', marginVertical: 10 }}>{data.mesContemplacao}º mês</Text>
                <Text style={{ fontSize: 8, color: cPrimaria }}>*Sujeito a variações do grupo.</Text>
              </View>
            )}
          </View>
        </View>

        {/* Total Final Pago Banner Largo */}
        <View style={{ ...page4Styles.cardDark, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 }}>
          <View style={{ width: '60%' }}>
            <Text style={page4Styles.totalLabel}>Total Final Pago</Text>
            <Text style={{ fontSize: 7, color: '#d9dadc', marginTop: 5 }}>Valor base para fins de simulação. Consulte o memorial descritivo.</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#ffffff', textAlign: 'right' }}>
              {formatCurrency(data.totalFinal || ((data.parcelaInicial || 0) * (data.prazo || 0)))}
            </Text>
            {temMultiplasCotas && (
              <Text style={{ fontSize: 8.5, color: '#d9dadc', textAlign: 'right', marginTop: 2 }}>
                {formatCurrency(totalFinalPorCota)} por cota
              </Text>
            )}
          </View>
        </View>
      </View>
    </Page>
    {/* PAGE 4: ESTRATÉGIA DE LANCE */}
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={{ fontSize: 10, color: '#99a0af', textTransform: 'uppercase' }}>ESTRATÉGIA</Text>
          <Text style={[styles.pageNumber, { backgroundColor: cSecundaria, color: cPrimaria }]}>PÁGINA 4 DE 6</Text>
        </View>

        <Text style={styles.sectionTitle}>
          {isSorteio ? 'Estratégia de Contemplação' : (isLanceFixo ? `Estratégia de Lance Fixo (${lanceFixoPct}%)` : 'Estratégia de Lance')}
        </Text>
        <Text style={[styles.textBody, { fontSize: 10, textAlign: 'left' }]}>
          {isSorteio
            ? 'Uma estrutura de consórcio planejada para aquisição através de contemplações por sorteio nas assembleias, conciliando investimento equilibrado e preservação de capital.'
            : (isLanceFixo
                ? `Estrutura planejada para participação na modalidade de Lance Fixo (${lanceFixoPct}% equivalente a ${parcelasLanceFixoPdf} parcelas do plano), garantindo previsibilidade na oferta sem depender de leilão livre.`
                : 'Uma alocação inteligente de recursos visando a aceleração da sua contemplação. Esta proposta foi desenhada para maximizar suas chances no curto prazo, equilibrando fluxo de caixa e competitividade no grupo.')}
        </Text>

        <View style={{ ...page4Styles.card, backgroundColor: '#f2f4f6', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 }}>
          <View>
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#585f6c' }}>CRÉDITO LÍQUIDO DISPONÍVEL</Text>
            <Text style={{ fontSize: 8.5, color: '#585f6c', marginTop: 2 }}>
              {qtdCotas} {qtdCotas === 1 ? 'cota' : 'cotas'}{temMultiplasCotas ? ` · ${formatCurrency(creditoLiquidoPorCota)} por cota` : ''}
            </Text>
          </View>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.creditoLiquido)}</Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
          <View style={{ ...page4Styles.card, width: '31%', backgroundColor: '#E0E5CF' }}>
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#585f6c', marginBottom: 20 }}>LANCE EMBUTIDO</Text>
            <Text style={{ fontSize: 10, color: '#99a0af', marginBottom: 5 }}>Valor da Carta Utilizado</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.lanceEmbutido)}</Text>
          </View>
          
          <View style={{ ...page4Styles.card, width: '31%', backgroundColor: '#E0E5CF' }}>
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#585f6c', marginBottom: 20 }}>RECURSOS PRÓPRIOS</Text>
            <Text style={{ fontSize: 10, color: '#99a0af', marginBottom: 5 }}>Capital imediato</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.recursosProprios)}</Text>
          </View>

          <View style={{ ...page4Styles.card, width: '34%', backgroundColor: cPrimaria, borderColor: cPrimaria }}>
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#ffffff', marginBottom: 20 }}>
              {isSorteio
                ? (data.lanceOfertado && data.lanceOfertado > 0 ? 'PAGAMENTO FURO (SORTEIO)' : 'CONTEMPLAÇÃO POR SORTEIO')
                : (isLanceFixo ? `LANCE FIXO ${lanceFixoPct}%` : 'LANCE TOTAL OFERTADO')}
            </Text>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#ffffff' }}>{formatCurrency(data.lanceOfertado)}</Text>
            {temMultiplasCotas && (data.lanceOfertado || 0) > 0 && (
              <Text style={{ fontSize: 7.5, color: '#ffffff', opacity: 0.9, marginTop: 2 }}>
                {formatCurrency(lanceOfertadoPorCota)} por cota
              </Text>
            )}
            <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: 5, borderRadius: 5, marginTop: 8, alignSelf: 'flex-start' }}>
              <Text style={{ fontSize: 10, color: '#ffffff' }}>
                {isSorteio && (!data.lanceOfertado || data.lanceOfertado === 0)
                  ? 'Contemplação por Sorteio'
                  : (isLanceFixo
                      ? `${parcelasLanceFixoPdf} parcelas · ${data.lanceOfertadoPercentual?.toFixed(2) || '0.00'}%`
                      : `${data.lanceOfertadoPercentual?.toFixed(2) || '0.00'}% da Carta`)}
              </Text>
            </View>
          </View>
        </View>

        {/* PARCELAS PÓS-CONTEMPLAÇÃO */}
        {data.modalidade !== 'pontual' && (
          <View style={{ marginTop: 10 }}>
            {data.parcelaPosContemplacaoInicial ? (
              <View style={{ ...page4Styles.card, backgroundColor: '#f9fafb', borderColor: '#e5e7eb', marginBottom: 0, padding: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, borderBottomWidth: 1, borderBottomColor: '#e5e7eb', paddingBottom: 4 }}>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#00441F', textTransform: 'uppercase' }}>
                    Fluxo de Parcelas Pós-Contemplação ({planoContratadoLabel})
                  </Text>
                  <Text style={{ fontSize: 8, color: '#585f6c' }}>
                    Prazo Total: {data.prazoEfetivo && data.prazoEfetivo < (data.prazo || 0) ? `${data.prazoEfetivo} meses (-${(data.prazo || 0) - data.prazoEfetivo}x)` : `${data.prazo} meses`}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={{ width: '48%', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e7e8ea', borderRadius: 6, padding: 8 }}>
                    <Text style={{ fontSize: 8, color: '#585f6c', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: 2 }}>
                      Parcela até o mês {Math.min(Math.ceil((data.prazo || 180) / 2), data.prazoEfetivo || data.prazo || 180)}
                    </Text>
                    <Text style={{ fontSize: 7, color: '#99a0af', marginBottom: 4 }}>
                      1ª metade do prazo (com taxa adm.)
                    </Text>
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#00441F' }}>
                      {formatCurrency(data.parcelaPosContemplacaoInicial)}
                    </Text>
                    {temMultiplasCotas && parcelaPosInicialPorCota !== undefined && (
                      <Text style={{ fontSize: 7, color: '#585f6c', marginTop: 2 }}>
                        {formatCurrency(parcelaPosInicialPorCota)} por cota
                      </Text>
                    )}
                  </View>

                  <View style={{ width: '48%', backgroundColor: '#E0E5CF', borderWidth: 1, borderColor: '#c5d0a1', borderRadius: 6, padding: 8 }}>
                    <Text style={{ fontSize: 8, color: '#00441F', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: 2 }}>
                      Parcela de {Math.ceil((data.prazo || 180) / 2) + 1} até {data.prazoEfetivo || data.prazo} meses
                    </Text>
                    <Text style={{ fontSize: 7, color: '#585f6c', marginBottom: 4 }}>
                      2ª metade do prazo (sem taxa adm.)
                    </Text>
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#00441F' }}>
                      {formatCurrency(data.parcelaPosContemplacao || data.parcelaFinal)}
                    </Text>
                    {temMultiplasCotas && (
                      <Text style={{ fontSize: 7, color: '#00441F', marginTop: 2 }}>
                        {formatCurrency(parcelaPosFinalPorCota)} por cota
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            ) : (
              <View style={{ ...page4Styles.card, backgroundColor: '#f9fafb', borderColor: '#e5e7eb', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 0, paddingVertical: 10, paddingHorizontal: 12 }}>
                <View>
                  <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#00441F', textTransform: 'uppercase' }}>
                    Parcela Pós-Contemplação ({planoContratadoLabel})
                  </Text>
                  <Text style={{ fontSize: 7.5, color: '#585f6c', marginTop: 2 }}>
                    Fluxo constante linear até a quitação final ({data.prazo} meses)
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#00441F' }}>
                    {formatCurrency(data.parcelaPosContemplacao || data.parcelaFinal)}
                  </Text>
                  {temMultiplasCotas && (
                    <Text style={{ fontSize: 7.5, color: '#585f6c', marginTop: 2 }}>
                      {formatCurrency(parcelaPosFinalPorCota)} por cota
                    </Text>
                  )}
                </View>
              </View>
            )}
          </View>
        )}

        <View style={{ borderLeftWidth: 4, borderLeftColor: cPrimaria, paddingLeft: 15, backgroundColor: '#E0E5CF', padding: 12, borderRadius: 5, marginTop: 10 }}>
          <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#00441F', marginBottom: 4 }}>RECOMENDAÇÃO ESTRATÉGICA</Text>
          <Text style={[styles.textBody, { fontSize: 9, textAlign: 'left' }]}>
            {data.tipoContemplacao === 'sorteio'
              ? 'Nesta modalidade, a cota concorre prioritariamente por sorteio mensal oficial da administradora, preservando sua liquidez integral para momento oportuno.'
              : '&quot;Nesta estratégia, parte da oferta é composta por lance embutido e parte por recursos próprios, aumentando a competitividade da operação e reduzindo a necessidade de capital imediato.&quot;'}
          </Text>
        </View>

        {data.parcelasFuro !== undefined && data.parcelasFuro > 0 ? (
          <View style={{ borderLeftWidth: 4, borderLeftColor: data.diluirFuro ? '#00CF7B' : '#f59e0b', paddingLeft: 15, backgroundColor: data.diluirFuro ? '#f0fdf4' : '#fffbeb', padding: 10, borderRadius: 5, marginTop: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
              <Text style={{ fontSize: 9.5, fontWeight: 'bold', color: data.diluirFuro ? '#166534' : '#92400e' }}>
                {`DETALHAMENTO DAS PARCELAS FURO (${data.parcelasFuro}x)`}
              </Text>
              <Text style={{ fontSize: 8.5, fontWeight: 'bold', color: data.diluirFuro ? '#15803D' : '#b45309' }}>
                {data.diluirFuro ? 'Diluído nas Parcelas a Vencer' : 'Furo na Contemplação, Lance ou Sorteio'}
              </Text>
            </View>
            <Text style={[styles.textBody, { fontSize: 8.5, textAlign: 'left', color: data.diluirFuro ? '#14532d' : '#78350f' }]}>
              {data.diluirFuro
                ? `Esta cota possui ${data.parcelasFuro} parcelas de furo diluídas linearmente nas parcelas a vencer, sem necessidade de desembolso extra na contemplação.`
                : `Esta cota possui ${data.parcelasFuro} parcelas de furo. Na contemplação, o valor correspondente (${formatCurrency(data.valorFuro || (data.parcelasFuro * (data.parcelaInicial || 0)))}) é quitado integralmente — furo na contemplação, lance ou sorteio.`}
            </Text>
          </View>
        ) : null}

        {!isSorteio && !isLanceFixo && (
          <>
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#00441F', marginTop: 10, marginBottom: 8 }}>IMPACTO NA CONTEMPLAÇÃO</Text>
            {(() => {
              let probabilidade = data.chancesOferta;
              const percentual = data.lanceOfertadoPercentual || 0;

              if (!probabilidade) {
                // Fallback se não usar a estimativa
                if (percentual >= 40) probabilidade = 'Alta';
                else if (percentual >= 25) probabilidade = 'Média';
                else probabilidade = 'Baixa';
              }

              let probColor = '#ef4444'; // Vermelho
              let barColors = [probColor, '#e7e8ea', '#e7e8ea'];

              if (probabilidade === 'Alta') {
                probColor = cPrimaria;
                barColors = [cPrimaria, cPrimaria, cPrimaria];
              } else if (probabilidade === 'Média') {
                probColor = '#f59e0b'; // Amarelo/Laranja
                barColors = [probColor, probColor, '#e7e8ea'];
              } else {
                probabilidade = 'Baixa';
              }

              return (
                <View style={page4Styles.card}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                      <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#00441F' }}>Probabilidade de Êxito</Text>
                      {data.mediaGrupo ? (
                        <Text style={{ fontSize: 10, color: '#585f6c', marginTop: 5 }}>
                          Baseado na média do grupo de {data.mediaGrupo}{data.isRodobens ? ' parcelas' : '%'} e na sua oferta de {data.ofertaAtualParaMedia}{data.isRodobens ? ' parcelas convertidas' : '%'}
                        </Text>
                      ) : (
                        <Text style={{ fontSize: 10, color: '#585f6c', marginTop: 5 }}>
                          Baseado no lance de {data.lanceOfertadoPercentual?.toFixed(2) || '0.00'}% ofertado
                        </Text>
                      )}
                    </View>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: probColor }}>{probabilidade}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', marginTop: 15, height: 8, borderRadius: 4, overflow: 'hidden' }}>
                    <View style={{ flex: 1, backgroundColor: barColors[0], marginRight: 2 }} />
                    <View style={{ flex: 1, backgroundColor: barColors[1], marginRight: 2 }} />
                    <View style={{ flex: 1, backgroundColor: barColors[2] }} />
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                    <Text style={{ fontSize: 8, color: probabilidade === 'Baixa' ? probColor : '#99a0af', fontWeight: probabilidade === 'Baixa' ? 'bold' : 'normal' }}>Baixa</Text>
                    <Text style={{ fontSize: 8, color: probabilidade === 'Média' ? probColor : '#99a0af', fontWeight: probabilidade === 'Média' ? 'bold' : 'normal' }}>Média</Text>
                    <Text style={{ fontSize: 8, color: probabilidade === 'Alta' ? probColor : '#99a0af', fontWeight: probabilidade === 'Alta' ? 'bold' : 'normal' }}>Alta</Text>
                  </View>
                </View>
              );
            })()}
          </>
        )}
      </View>
    </Page>

    {/* PAGE 5: OPERAÇÃO COMPLETA (RESUMO EXECUTIVO) */}
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={{ fontSize: 10, color: '#99a0af', textTransform: 'uppercase' }}>OPERAÇÃO COMPLETA</Text>
          <Text style={[styles.pageNumber, { backgroundColor: cSecundaria, color: cPrimaria }]}>PÁGINA 5 DE 6</Text>
        </View>

        <Text style={styles.sectionTitle}>Resumo Executivo da Operação</Text>
        <Text style={[styles.textBody, { fontSize: 10, textAlign: 'left', marginBottom: 15 }]}>Visão consolidada da sua estrutura de consórcio, contemplando detalhes do crédito, parcelamento e a estratégia de lance.</Text>

        {/* Bloco Superior: Créditos */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <View style={{ ...page4Styles.card, width: '48%', backgroundColor: '#00441F' }}>
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#ffffff', marginBottom: 5 }}>
              {temMultiplasCotas ? `TOTAL DA OPERAÇÃO (${qtdCotas} COTAS)` : `CRÉDITO BRUTO (${qtdCotas} COTA)`}
            </Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#ffffff' }}>{formatCurrency(data.creditoBruto)}</Text>
            {temMultiplasCotas && (
              <Text style={{ fontSize: 8, color: '#d9dadc', marginTop: 3 }}>
                Valor por cota: {formatCurrency(creditoPorCota)}
              </Text>
            )}
          </View>
          <View style={{ ...page4Styles.card, width: '48%', backgroundColor: cPrimaria, borderColor: cPrimaria }}>
            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#ffffff', marginBottom: 5 }}>CRÉDITO LÍQUIDO DISPONÍVEL</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#ffffff' }}>{formatCurrency(data.creditoLiquido)}</Text>
            {temMultiplasCotas && (
              <Text style={{ fontSize: 8, color: '#ffffff', opacity: 0.9, marginTop: 3 }}>
                Por cota: {formatCurrency(creditoLiquidoPorCota)}
              </Text>
            )}
          </View>
        </View>

        {/* Bloco Central: Lance e Parcelas */}
        <View style={{ ...page4Styles.card, width: '100%', marginBottom: 10, backgroundColor: '#f2f4f6' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#00441F' }}>ESTRUTURA DA OFERTA E PAGAMENTO</Text>
            <Text style={{ fontSize: 8.5, fontWeight: 'bold', color: cPrimaria }}>Plano: {planoContratadoLabel}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ width: '48%' }}>
              <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#585f6c', marginBottom: 5 }}>
                {isSorteio
                  ? (data.lanceOfertado && data.lanceOfertado > 0 ? 'PAGAMENTO NO SORTEIO (FURO)' : 'PAGAMENTO NA CONTEMPLAÇÃO')
                  : (isLanceFixo ? `LANCE FIXO ${lanceFixoPct}% (${parcelasLanceFixoPdf} PARCELAS)` : 'LANCE TOTAL OFERTADO')}
              </Text>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.lanceOfertado)}</Text>
              {temMultiplasCotas && (data.lanceOfertado || 0) > 0 && (
                <Text style={{ fontSize: 7.5, color: '#585f6c', marginTop: 1 }}>
                  ({formatCurrency(lanceOfertadoPorCota)} por cota)
                </Text>
              )}
              <Text style={{ fontSize: 8, color: '#99a0af', marginTop: 2 }}>
                {isSorteio && (!data.lanceOfertado || data.lanceOfertado === 0)
                  ? 'Contemplação por Sorteio'
                  : (isLanceFixo
                      ? `${parcelasLanceFixoPdf} parcelas do plano · ${data.lanceOfertadoPercentual?.toFixed(2) || '0.00'}%`
                      : `${data.lanceOfertadoPercentual?.toFixed(2) || '0.00'}% da Carta`)}
              </Text>
              
              <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', paddingRight: 15 }}>
                <View>
                  <Text style={{ fontSize: 8, color: '#585f6c' }}>Embutido</Text>
                  <Text style={{ fontSize: 10, fontWeight: 'bold' }}>{formatCurrency(data.lanceEmbutido)}</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 8, color: '#585f6c' }}>Rec. Próprios</Text>
                  <Text style={{ fontSize: 10, fontWeight: 'bold' }}>{formatCurrency(data.recursosProprios)}</Text>
                </View>
              </View>
            </View>

            <View style={{ width: '48%', borderLeftWidth: 1, borderLeftColor: '#d9dadc', paddingLeft: 15 }}>
              <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#585f6c', marginBottom: 5 }}>
                {temRateio
                  ? (temDescontoPrimeira ? `1ª PARCELA (-${data.descontoPrimeiraParcela}%)` : `1ª À ${data.rateioMeses}ª PARCELA (RATEIO 50%)`)
                  : (temDescontoPrimeira
                      ? `1ª PARCELA (-${data.descontoPrimeiraParcela}%)`
                      : (data.parcelaFinalNormal !== undefined && prazoAVencerPdf > meioPrazoPdf
                          ? `PARCELA INICIAL (1ª À ${meioPrazoPdf}ª)`
                          : 'PARCELA INICIAL'))}
              </Text>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.parcelaInicial)}</Text>
              {temMultiplasCotas && (
                <Text style={{ fontSize: 7.5, color: '#585f6c', marginTop: 1 }}>
                  ({formatCurrency(parcelaInicialPorCota)} por cota)
                </Text>
              )}
              {temDescontoPrimeira && (
                <Text style={{ fontSize: 7.5, color: '#00441F', marginTop: 2 }}>
                  {temRateio ? `2ª à ${data.rateioMeses}ª (Rateio): ` : 'A partir da 2ª: '}
                  <Text style={{ fontWeight: 'bold' }}>{formatCurrency(data.parcelaAposPrimeira)}</Text>
                </Text>
              )}
              {temRateio && (
                <Text style={{ fontSize: 7.5, color: '#00441F', marginTop: 2 }}>
                  {(data.rateioMeses || 0) + 1}ª em diante (Pós-Rateio): <Text style={{ fontWeight: 'bold' }}>~{formatCurrency(data.parcelaPosRateio)}</Text>
                </Text>
              )}
              {data.parcelaFinalNormal !== undefined && prazoAVencerPdf > meioPrazoPdf && (
                <Text style={{ fontSize: 7, color: '#6b7280', marginTop: 2 }}>
                  Sem contemplar ({meioPrazoPdf + 1}ª à {prazoAVencerPdf}ª): <Text style={{ fontWeight: 'bold', color: '#4b5563' }}>{formatCurrency(data.parcelaFinalNormal)}</Text>
                  {temMultiplasCotas && parcelaFinalNormalPorCota !== undefined ? ` (${formatCurrency(parcelaFinalNormalPorCota)}/cota)` : ''}
                </Text>
              )}
              {data.parcelaPosContemplacaoInicial ? (
                <View style={{ marginTop: 2 }}>
                  <Text style={{ fontSize: 7.5, color: '#585f6c' }}>
                    Pós (até {Math.min(Math.ceil((data.prazo || 0) / 2), data.prazoEfetivo || data.prazo || 0)}x): <Text style={{ fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.parcelaPosContemplacaoInicial)}</Text>
                  </Text>
                  <Text style={{ fontSize: 7.5, color: '#585f6c', marginTop: 1 }}>
                    Pós ({Math.ceil((data.prazo || 0) / 2) + 1} a {data.prazoEfetivo || data.prazo}x): <Text style={{ fontWeight: 'bold', color: '#00441F' }}>{formatCurrency(data.parcelaPosContemplacao || data.parcelaFinal)}</Text>
                  </Text>
                </View>
              ) : (
                <Text style={{ fontSize: 8, color: '#99a0af', marginTop: 2 }}>Pós-Contemplação: {formatCurrency(data.parcelaPosContemplacao || data.parcelaFinal)}</Text>
              )}

              {data.parcelaPosAdesao ? (
                <View style={{ marginTop: 10 }}>
                  <Text style={{ fontSize: 8, color: '#585f6c' }}>Após {data.prazoTaxaAdesao || 0}x adesão</Text>
                  <Text style={{ fontSize: 10, fontWeight: 'bold' }}>{formatCurrency(data.parcelaPosAdesao)}</Text>
                </View>
              ) : (
                <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ fontSize: 8, color: '#585f6c' }}>Prazo Total</Text>
                    <Text style={{ fontSize: 10, fontWeight: 'bold' }}>{data.prazo} meses</Text>
                  </View>
                  {data.parcelasFuro !== undefined && data.parcelasFuro > 0 ? (
                    <View>
                      <Text style={{ fontSize: 8, color: '#585f6c', textAlign: 'right' }}>Parcelas Furo</Text>
                      <Text style={{ fontSize: 9.5, fontWeight: 'bold', textAlign: 'right', color: data.diluirFuro ? '#15803D' : '#b91c1c' }}>
                        {data.parcelasFuro}x ({data.diluirFuro ? 'Diluído nas parcelas a vencer' : 'Furo na contemplação, lance ou sorteio'})
                      </Text>
                    </View>
                  ) : (
                    data.isRodobens ? (
                      <View>
                        <Text style={{ fontSize: 8, color: '#585f6c', textAlign: 'right' }}>Parcelas Furo</Text>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', textAlign: 'right', color: '#00441F' }}>0 (Sem furo)</Text>
                      </View>
                    ) : null
                  )}
                </View>
              )}
              <View style={{ marginTop: 8, paddingTop: 6, borderTopWidth: 1, borderTopColor: '#e5e7eb', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 8, color: '#585f6c' }}>Seguro Prestamista</Text>
                <Text style={{ fontSize: 9, fontWeight: 'bold', color: comSeguro ? '#15803D' : '#585f6c' }}>
                  {comSeguro ? `Com Seguro (${seguroPct}%)` : 'Sem Seguro (0%)'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Bloco Inferior: Probabilidade e Resumo */}
        {isSorteio ? (
          <View style={{ ...page4Styles.cardDark, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 10, color: '#d9dadc', textTransform: 'uppercase' }}>Total Final Pago</Text>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#ffffff' }}>{formatCurrency(data.totalFinal || ((data.parcelaInicial || 0) * (data.prazo || 0)))}</Text>
              {temMultiplasCotas && (
                <Text style={{ fontSize: 8, color: '#d9dadc', marginTop: 2 }}>
                  {formatCurrency(totalFinalPorCota)} por cota
                </Text>
              )}
            </View>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ width: '58%' }}>
              {(() => {
                let probabilidade = data.chancesOferta;
                const percentual = data.lanceOfertadoPercentual || 0;
                if (!probabilidade) {
                  if (percentual >= 40) probabilidade = 'Alta';
                  else if (percentual >= 25) probabilidade = 'Média';
                  else probabilidade = 'Baixa';
                }
                let probColor = '#ef4444'; 
                let barColors = [probColor, '#e7e8ea', '#e7e8ea'];
                if (probabilidade === 'Alta') { probColor = cPrimaria; barColors = [cPrimaria, cPrimaria, cPrimaria]; }
                else if (probabilidade === 'Média') { probColor = '#f59e0b'; barColors = [probColor, probColor, '#e7e8ea']; }
                else { probabilidade = 'Baixa'; }

                return (
                  <View style={page4Styles.card}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <View>
                        <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#00441F' }}>Probabilidade de Êxito</Text>
                        <Text style={{ fontSize: 8, color: '#585f6c', marginTop: 5 }}>
                          {data.mediaGrupo ? `Baseado na média do grupo e oferta atual.` : `Baseado no lance de ${percentual.toFixed(2)}%`}
                        </Text>
                      </View>
                      <Text style={{ fontSize: 14, fontWeight: 'bold', color: probColor }}>{probabilidade}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 10, height: 6, borderRadius: 3, overflow: 'hidden' }}>
                      <View style={{ flex: 1, backgroundColor: barColors[0], marginRight: 2 }} />
                      <View style={{ flex: 1, backgroundColor: barColors[1], marginRight: 2 }} />
                      <View style={{ flex: 1, backgroundColor: barColors[2] }} />
                    </View>
                  </View>
                );
              })()}
            </View>

            <View style={{ width: '38%' }}>
              <View style={{ ...page4Styles.card, backgroundColor: cSecundaria, borderColor: cPrimaria, marginBottom: 10, padding: 12 }}>
                <Text style={[page4Styles.label, { color: cPrimaria }]}>Estimativa</Text>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#00441F', marginVertical: 5 }}>{data.mesContemplacao}º mês</Text>
              </View>
              <View style={{ ...page4Styles.cardDark, padding: 12 }}>
                <Text style={{ fontSize: 8, color: '#d9dadc' }}>Total Final Pago</Text>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#ffffff', marginTop: 2 }}>{formatCurrency(data.totalFinal || ((data.parcelaInicial || 0) * (data.prazo || 0)))}</Text>
                {temMultiplasCotas && (
                  <Text style={{ fontSize: 7.5, color: '#d9dadc', marginTop: 2 }}>
                    {formatCurrency(totalFinalPorCota)} por cota
                  </Text>
                )}
              </View>
            </View>
          </View>
        )}
      </View>
    </Page>

    {/* PAGE 6: PRÓXIMOS PASSOS */}
    <Page size="A4" style={styles.page}>
      <View style={{ ...styles.section, justifyContent: 'space-between' }}>
        <View>
          <View style={styles.headerRow}>
            <Text style={{ fontSize: 10, color: '#99a0af', textTransform: 'uppercase' }}>FORMALIZAÇÃO</Text>
            <Text style={[styles.pageNumber, { backgroundColor: cSecundaria, color: cPrimaria }]}>PÁGINA 6 DE 6</Text>
          </View>

          <Text style={{ ...styles.sectionTitle, textAlign: 'center' }}>Próximo passo para avançar com sua estratégia</Text>
          <Text style={{ ...styles.textBody, textAlign: 'center', paddingHorizontal: 40, marginBottom: 30 }}>Revisamos cuidadosamente seu cenário e estruturamos uma solução de consórcio que alinha previsibilidade financeira com alto poder de alavancagem.</Text>

          <View style={{ borderWidth: 1, borderColor: cPrimaria, borderRadius: 8, padding: 20, marginBottom: 30 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
              <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#00441F' }}>Resumo Estratégico</Text>
              <Text style={{ fontSize: 9, fontWeight: 'bold', color: cPrimaria }}>Plano Contratado: {planoContratadoLabel}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
              <View>
                <Text style={{ fontSize: 8, color: '#585f6c', textTransform: 'uppercase' }}>Categoria</Text>
                <Text style={{ fontSize: 11, fontWeight: 'bold', textTransform: 'capitalize' }}>{data.produto}</Text>
              </View>
              <View>
                <Text style={{ fontSize: 8, color: '#585f6c', textTransform: 'uppercase' }}>Qtd. Cotas</Text>
                <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{qtdCotas} {qtdCotas === 1 ? 'cota' : 'cotas'}</Text>
              </View>
              {temMultiplasCotas && (
                <View>
                  <Text style={{ fontSize: 8, color: '#585f6c', textTransform: 'uppercase' }}>Valor/Cota</Text>
                  <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{formatCurrency(creditoPorCota)}</Text>
                </View>
              )}
              <View>
                <Text style={{ fontSize: 8, color: '#585f6c', textTransform: 'uppercase' }}>{temMultiplasCotas ? 'Total Operação' : 'Crédito Líquido'}</Text>
                <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{formatCurrency(temMultiplasCotas ? data.creditoBruto : data.creditoLiquido)}</Text>
              </View>
              <View>
                <Text style={{ fontSize: 8, color: cPrimaria, textTransform: 'uppercase' }}>Parcela Inicial</Text>
                <Text style={{ fontSize: 11, fontWeight: 'bold', color: cPrimaria }}>{formatCurrency(data.parcelaInicial)}</Text>
              </View>
            </View>
            <View style={{ backgroundColor: cSecundaria, padding: 10, borderRadius: 5 }}>
              <Text style={{ fontSize: 9.5, color: cPrimaria, fontWeight: 'bold' }}>
                Esta estratégia foi desenhada para maximizar suas chances de contemplação mantendo a parcela dentro de uma margem segura de fluxo de caixa.
                {temRateio ? ` Campanha de Rateio: 1ª à ${data.rateioMeses}ª parcela com 50% (${formatCurrency(temDescontoPrimeira ? data.parcelaAposPrimeira : data.parcelaInicial)}) e a partir da ${(data.rateioMeses || 0) + 1}ª parcela integral + diluição do saldo (${formatCurrency(data.parcelaPosRateio)}).` : ''}
                {temDescontoPrimeira && !temRateio ? ` Campanha ativa: ${data.descontoPrimeiraParcela}% de desconto na 1ª parcela (${formatCurrency(data.parcelaInicial)}), seguindo em ${formatCurrency(data.parcelaAposPrimeira)} a partir da 2ª parcela.` : ''}
                {data.parcelasFuro !== undefined && data.parcelasFuro > 0 ? ` Operação estruturada com ${data.parcelasFuro} parcelas de furo (${data.diluirFuro ? 'diluído nas parcelas a vencer' : 'furo na contemplação, lance ou sorteio'}).` : ''}
                {comSeguro ? ` Contratação com Seguro Prestamista (${seguroPct}%).` : ' Contratação sem Seguro Prestamista.'}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'column' }}>
            <View style={{ ...page4Styles.card, width: '100%', backgroundColor: '#E0E5CF', marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#00441F', marginBottom: 5 }}>Gerente de Negócios</Text>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: cPrimaria, marginBottom: 5 }}>{data.gerenteNome}</Text>
                <Text style={{ fontSize: 12, color: '#585f6c', marginTop: 10 }}>Data: {data.data}</Text>
              </View>
              
              <View style={{ alignItems: 'center' }}>
                {data.empresaLogo && (
                  <View style={{ width: 70, height: 70, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent', marginBottom: 5 }}>
                    <Image src={data.empresaLogo} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </View>
                )}
                <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#00441F' }}>{data.empresaNome}</Text>
                <Text style={{ fontSize: 8, color: '#585f6c', marginTop: 2 }}>Parceiro Autorizado Rodobens</Text>
              </View>
            </View>

            <View style={{ ...page4Styles.card, width: '100%', backgroundColor: cPrimaria, borderColor: cPrimaria, paddingVertical: 30 }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 15 }}>Vamos avançar com essa estratégia?</Text>
              <Text style={{ fontSize: 14, color: '#ffffff', lineHeight: 1.5 }}>Seu próximo passo é confirmar o interesse para iniciarmos o processo de reserva da cota no grupo selecionado.</Text>
            </View>
          </View>
        </View>

        {/* Aviso Legal de Responsabilidade */}
        <View style={{ borderTopWidth: 1, borderTopColor: '#e7e8ea', paddingTop: 15, marginTop: 20 }}>
          <Text style={{ fontSize: 7, color: '#99a0af', textAlign: 'justify', lineHeight: 1.3 }}>
            AVISO: Ao gerar esta proposta, o usuário declara que os dados, taxas, prazos e informações comerciais foram inseridos sob sua responsabilidade. O sistema atua apenas como ferramenta de cálculo estimativo e não representa qualquer administradora direta de consórcio.
          </Text>
        </View>
      </View>
    </Page>
  </Document>
  );
};

