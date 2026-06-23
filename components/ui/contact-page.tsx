'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Check, Copy, LucideIcon, Mail, MapPin, Phone, Github, Linkedin, Instagram } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';

const APP_EMAIL = 'abdullahfarooq61305@gmail.com';
const APP_PHONE = '+923253876117';
const APP_PHONE_2 = '+923253876117';

export function ContactPage() {
	const socialLinks = [
		{ icon: Github, href: 'https://github.com/abdullah61305', label: 'GitHub' },
		{ icon: Linkedin, href: 'https://www.linkedin.com/in/abdullah-farooq-7227752a2/', label: 'LinkedIn' },
		{ icon: Instagram, href: 'https://www.instagram.com/mickey.sayss?igsh=MTdleXIzbjJhZzc4bQ%3D%3D&utm_source=qr', label: 'Instagram' },
	];

	return (
		<div className="min-h-screen w-full bg-[#0d1410] text-[#a8e6a1]">
			<div className="mx-auto h-full max-w-6xl lg:border-x border-[#a8e6a1]/30">
				<div className="flex grow flex-col justify-center px-4 md:px-6 pt-32 pb-16 text-center">
					<h1 className="text-4xl font-inter md:text-5xl mb-4">
						<span className="text-white italic font-light">Get</span> <span className="text-[#6b7a5a] font-bold">In Touch</span>
					</h1>
					<p className="text-[#a1a1aa] mb-5 text-base">Let&apos;s build something intelligent.</p>
				</div>
				<BorderSeparator />
				<div className="grid md:grid-cols-3">
					<Box icon={Mail} title="Email" description="Reach out anytime.">
						<a href={`mailto:${APP_EMAIL}`} className="font-mono text-base font-medium tracking-wide hover:text-white transition-colors">
							{APP_EMAIL}
						</a>
						<CopyButton className="size-6" test={APP_EMAIL} />
					</Box>
					<Box icon={MapPin} title="Location" description="Based in">
						<span className="font-mono text-base font-medium tracking-wide">Faisalabad, Pakistan</span>
					</Box>
					<Box icon={Phone} title="Phone" description="Available for calls." className="border-b-0 md:border-r-0">
						<div>
							<div className="flex items-center gap-x-2">
								<a href={`tel:${APP_PHONE}`} className="block font-mono text-base font-medium tracking-wide hover:text-white transition-colors">
									{APP_PHONE}
								</a>
								<CopyButton className="size-6" test={APP_PHONE} />
							</div>
						</div>
					</Box>
				</div>
				<BorderSeparator />
				<div className="relative flex h-full min-h-[320px] items-center justify-center">
					<div className="relative z-1 space-y-6">
						<h2 className="text-center text-3xl font-inter md:text-4xl">
							<span className="text-white italic font-light">Find</span> <span className="text-[#6b7a5a] font-bold">Online</span>
						</h2>
						<div className="flex flex-wrap items-center justify-center gap-4">
							{socialLinks.map((link) => (
								<a 
									key={link.label} 
									href={link.href} 
									target="_blank" 
									rel="noopener noreferrer" 
									className="bg-gray-900 hover:bg-[#a8e6a1] hover:text-[#0a0a0a] transition-colors flex items-center gap-x-2 rounded-full border border-[#a8e6a1]/30 px-4 py-2"
								>
									<link.icon className="size-4" />
									<span className="font-mono text-sm font-medium tracking-wide">{link.label}</span>
								</a>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function BorderSeparator() { 
	return <div className="relative h-px w-full border-b border-gray-800" />; 
}

type ContactBox = React.ComponentProps<'div'> & { 
	icon: LucideIcon; 
	title: string; 
	description: string; 
};

function Box({ title, description, className, children, icon: IconComponent, ...props }: ContactBox) {
	return (
		<div className={cn('flex flex-col justify-between border-b border-[#a8e6a1]/30 md:border-r md:border-b-0', className)}>
			<div className="bg-gray-900/40 flex items-center gap-x-3 border-b border-[#a8e6a1]/30 p-4">
				<IconComponent className="text-[#a8e6a1] size-5" strokeWidth={1} />
				<h2 className="font-heading text-lg font-medium tracking-wider text-[#a8e6a1]">{title}</h2>
			</div>
			<div className="flex items-center gap-x-2 p-4 py-12">{children}</div>
			<div className="border-t border-[#a8e6a1]/30 p-4"><p className="text-[#a8e6a1]/70 text-sm">{description}</p></div>
		</div>
	);
}

type CopyButtonProps = ButtonProps & { test: string; };

function CopyButton({ className, variant = 'ghost', size = 'icon', test, ...props }: CopyButtonProps) {
	const [copied, setCopied] = React.useState<boolean>(false);
	
	const handleCopy = async () => { 
		try { 
			await navigator.clipboard.writeText(test); 
			setCopied(true); 
			setTimeout(() => setCopied(false), 1500); 
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	};
	
	return (
		<Button 
			variant={variant} 
			size={size} 
			className={cn('disabled:opacity-100 text-[#a8e6a1] hover:text-white relative', className)} 
			onClick={handleCopy} 
			disabled={copied || props.disabled} 
			{...props}
		>
			<div className={cn('transition-all', copied ? 'scale-100 opacity-100' : 'scale-0 opacity-0')}>
				<Check className="size-3.5 stroke-[#a8e6a1]" />
			</div>
			<div className={cn('absolute transition-all', copied ? 'scale-0 opacity-0' : 'scale-100 opacity-100')}>
				<Copy className="size-3.5" />
			</div>
		</Button>
	);
}
