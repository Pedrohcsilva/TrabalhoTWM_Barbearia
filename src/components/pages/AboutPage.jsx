
// Página "Sobre" da barbearia
import React from "react";
// Componente de carrossel de imagens do Bootstrap

// Importa as imagens dos clientes da pasta assets
import foto1 from '../../assets/1_pink-fire-easy-resizecom-easy-resizecom.jpg';
import foto2 from '../../assets/corte-de-cabelo-masculino-low-fade-cacheado-easy-resizecom.jpg';
import foto3 from '../../assets/corte-undercut.jpg';
import foto4 from '../../assets/CORTES-DE-CABELO-MASCULINO-2025 (7).jpg';
import foto5 from '../../assets/Low-Fade-com-Caesar-Cut-Imagem-Taglio-Capelli-Uomo.jpg';
import foto6 from '../../assets/maxresdefault-2-easy-resizecom.jpg';
import Carousel from 'react-bootstrap/Carousel';

const AboutPage = () => {
	return (
		<div className="about-bg">
			<div
				style={{
					maxWidth: 900,
					width: "100%",
					margin: "0 auto",
					textAlign: "center",
					padding: "32px 24px",
					boxSizing: "border-box"
				}}
			>
				{/* Título da página */}
				<h1 style={{ fontWeight: 800, marginBottom: 16 }}>Sobre a Barbearia do Pedro</h1>
				{/* Descrição da barbearia */}
				<p style={{ fontSize: "1.15rem", marginBottom: 24 }}>
					Fundada em 2015, a Barbearia do Pedro é referência em estilo, qualidade e atendimento personalizado na região central de São Paulo. Nossa missão é proporcionar a melhor experiência para nossos clientes, combinando tradição e modernidade em cada corte.
				</p>
				{/* Lista de diferenciais */}
				<h2 style={{ fontWeight: 700, marginTop: 32, marginBottom: 12 }}>Nossos Diferenciais</h2>
				<ul style={{ textAlign: "left", maxWidth: 700, margin: "0 auto 24px auto", fontSize: "1.1rem", lineHeight: 1.7 }}>
					<li>Equipe experiente e qualificada</li>
					<li>Ambiente climatizado e confortável</li>
					<li>Produtos de alta qualidade</li>
					<li>Agendamento online rápido e fácil</li>
					<li>Atendimento para todas as idades</li>
				</ul>
				{/* Endereço e horário */}
				<h2 style={{ fontWeight: 700, marginTop: 32, marginBottom: 12 }}>Onde estamos</h2>
				<p style={{ marginBottom: 24 }}>
					Rua das Flores, 123 - Centro, Uberlândia/MG<br />
					Horário de funcionamento: Segunda a Sábado, das 8h às 19h
				</p>
				{/* Convite para conhecer */}
				<h2 style={{ fontWeight: 700, marginTop: 32, marginBottom: 12 }}>Venha nos conhecer!</h2>
				<p>
					Na Barbearia do Pedro, cada cliente é único. Venha tomar um café, bater um papo e sair com o visual renovado!
				</p>
				{/* Carrossel de fotos de clientes usando imagens da pasta assets */}
				<h2 style={{ fontWeight: 700, marginTop: 40, marginBottom: 20 }}>Clientes Satisfeitos</h2>
				<div style={{ display: 'flex', justifyContent: 'center' }}>
					<Carousel style={{ width: '50vw', minWidth: 320, maxWidth: 700 }}>
						<Carousel.Item>
							<img
								className="d-block w-100"
								src={foto1}
								alt="Marcos"
								style={{ borderRadius: 12, height: 350, objectFit: 'cover' }}
							/>
							<Carousel.Caption>
								<p>Marcos</p>
							</Carousel.Caption>
						</Carousel.Item>
						<Carousel.Item>
							<img
								className="d-block w-100"
								src={foto2}
								alt="Zé"
								style={{ borderRadius: 12, height: 350, objectFit: 'cover' }}
							/>
							<Carousel.Caption>
								<p>Zé</p>
							</Carousel.Caption>
						</Carousel.Item>
						<Carousel.Item>
							<img
								className="d-block w-100"
								src={foto3}
								alt="Reginaldo"
								style={{ borderRadius: 12, height: 350, objectFit: 'cover' }}
							/>
							<Carousel.Caption>
								<p>Reginaldo</p>
							</Carousel.Caption>
						</Carousel.Item>
						<Carousel.Item>
							<img
								className="d-block w-100"
								src={foto4}
								alt="Joaquim"
								style={{ borderRadius: 12, height: 350, objectFit: 'cover' }}
							/>
							<Carousel.Caption>
								<p>Joaquim</p>
							</Carousel.Caption>
						</Carousel.Item>
						<Carousel.Item>
							<img
								className="d-block w-100"
								src={foto5}
								alt="Pedro"
								style={{ borderRadius: 12, height: 350, objectFit: 'cover' }}
							/>
							<Carousel.Caption>
								<p>Pedro</p>
							</Carousel.Caption>
						</Carousel.Item>
						<Carousel.Item>
							<img
								className="d-block w-100"
								src={foto6}
								alt="Cliente 6"
								style={{ borderRadius: 12, height: 350, objectFit: 'cover' }}
							/>
							<Carousel.Caption>
								<p>Cliente 6</p>
							</Carousel.Caption>
						</Carousel.Item>
					</Carousel>
				</div>
			</div>
		</div>
	);
};

// Exporta a página para uso no App.jsx
export default AboutPage;
