import React from 'react';
import { notFound } from "next/navigation";
import { projects } from '@/utils/types/all-types';
import { alt } from '@/utils/alt';
import Image from 'next/image';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { id } = await params;

  //GETS THE ID OF THE SPECIFIC PAGE
  const project = projects.find((eachProject) => eachProject.id === id);
  if (!project) return notFound();

  return (
    <div className="h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto mt-[6rem] md:mt-[8rem] flex flex-col px-5 md:px-10 pb-24">
      <h1 className='heading_text'>{project.title}</h1>
      <p className='mt-2 2xl:text-xl md:w-[50%]'>{project.description}</p>
      <div className='mt-8 w-full h-[350px] md:h-[600px] 2xl:h-[700px] rounded-xl relative'>
        <Image
          className="object-cover rounded-xl"
          src={project.image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />
      </div>
      <h2 className='text-[clamp(1.75rem,3vw,36px)] mt-5 opacity-[0.6]'>Case Study</h2>
      <h3 className='text-[clamp(1rem,2vw,24px)] mt-2 font-semibold'>Problem</h3>
      <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl mt-2'>{project.problem}</p>
      <h3 className='text-[clamp(1rem,2vw,24px)] mt-12 font-semibold'>Solution</h3>
      <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl mt-2'>{project.solution}</p>
      <h3 className='text-[clamp(1rem,2vw,24px)] mt-12 font-semibold'>Impact</h3>
      <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl mt-2'>{project.impact}</p>
    </div>
  )
}

export default ProjectPage;
